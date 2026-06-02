import gulp from 'gulp';
import pump from 'pump';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import order from 'ordered-read-streams';

import livereload from 'gulp-livereload';
import postcss    from 'gulp-postcss';
import concat     from 'gulp-concat';
import uglify     from 'gulp-uglify';
import beeper     from 'beeper';
import gulpZip    from 'gulp-zip';

import easyimport     from 'postcss-easy-import';
import presetEnv      from 'postcss-preset-env';
import customMedia    from 'postcss-custom-media';
import autoprefixer   from 'autoprefixer';
import cssnano        from 'cssnano';

const { series, parallel, watch, src, dest } = gulp;

// ESM has no require.resolve; createRequire restores it so we can locate the
// installed shared-theme-assets package and read our own package.json.
const require = createRequire(import.meta.url);

const sharedThemeAssetsPath = path.dirname(
    require.resolve('@tryghost/shared-theme-assets/package.json')
);

function serve(done) {
    livereload.listen();
    done();
}

function handleError(done) {
    return function (err) {
        if (err) beeper();
        return done(err);
    };
}

function hbs(done) {
    pump([
        src(['*.hbs', 'partials/**/*.hbs']),
        livereload()
    ], handleError(done));
}

function css(done) {
    pump([
        src('assets/css/screen.css', { sourcemaps: true }),
        postcss([
            easyimport,
            customMedia(),
            presetEnv({
                stage: 2,
                features: {
                    'nesting-rules': true,
                    'custom-properties': false,
                    'logical-properties-and-values': true,
                    'cascade-layers': false
                }
            }),
            autoprefixer(),
            cssnano({ preset: ['default', { discardComments: { removeAll: true } }] })
        ]),
        concat('cipher.min.css'),
        dest('assets/built/', { sourcemaps: '.' }),
        livereload()
    ], handleError(done));
}

function getJsFiles(version) {
    const jsFiles = [
        src(`${sharedThemeAssetsPath}/assets/js/${version}/lib/**/*.js`),
        src(`${sharedThemeAssetsPath}/assets/js/${version}/main.js`)
    ];
    // main.js MUST come before modules/* — it defines window.CIPHER.register,
    // which every module calls at parse time. Reversing the order means
    // modules silently no-op (this is what was breaking the theme toggle).
    jsFiles.push(src('assets/js/main.js'));
    if (fs.existsSync('assets/js/modules')) {
        jsFiles.push(src('assets/js/modules/*.js'));
    }
    return jsFiles;
}

function js(done) {
    pump([
        order(getJsFiles('v1'), { sourcemaps: true }),
        concat('cipher.min.js'),
        uglify(),
        dest('assets/built/', { sourcemaps: '.' }),
        livereload()
    ], handleError(done));
}

function zipper(done) {
    const filename = require('./package.json').name + '.zip';
    pump([
        src([
            '**',
            '!node_modules', '!node_modules/**',
            '!dist', '!dist/**',
            '!_archive_solo', '!_archive_solo/**',
            '!_origin-defualt-theme', '!_origin-defualt-theme/**',
            '!_*', '!_*/**',
            '!yarn-error.log',
            '!package-lock.json'
        ]),
        gulpZip(filename),
        dest('dist/')
    ], handleError(done));
}

const hbsWatcher = () => watch(['*.hbs', 'partials/**/*.hbs'], hbs);
const cssWatcher = () => watch('assets/css/**/*.css', css);
const jsWatcher  = () => watch('assets/js/**/*.js', js);

const watcher = parallel(hbsWatcher, cssWatcher, jsWatcher);
const build   = series(css, js);

export { build };
export const zip = series(build, zipper);
export default series(build, serve, watcher);
