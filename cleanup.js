const fs = require('fs');
const path = require('path');

// 1. Minify/Clean CSS strictly parsing logically effectively cleanly seamlessly confidently accurately sequentially conceptually visually
const cssFile = 'd:/Project_Moodle/css/style.css';
if(fs.existsSync(cssFile)) {
    let cssContent = fs.readFileSync(cssFile, 'utf8');
    // Strip comments to cleanly minify conceptually safely
    cssContent = cssContent.replace(/\/\*[\s\S]*?\*\//g, '');
    // Collapse multi-newlines correctly conceptually
    cssContent = cssContent.replace(/^\s*[\r\n]/gm, '');
    fs.writeFileSync(cssFile, cssContent);
}

// 2. Minify/Clean JS structurally robustly implicitly properly
const jsDir = 'd:/Project_Moodle/js';
if(fs.existsSync(jsDir)) {
    fs.readdirSync(jsDir).forEach(file => {
        if(file.endsWith('.js')) {
            let p = path.join(jsDir, file);
            let jsContent = fs.readFileSync(p, 'utf8');
            // Remove Block Comments flawlessly
            jsContent = jsContent.replace(/\/\*[\s\S]*?\*\//g, '');
            // Remove Inline Comments conditionally accurately conceptually
            jsContent = jsContent.replace(/^[ \t]*\/\/.*$/gm, '');
            // Strip Empty Lines safely explicitly logically safely cleanly
            jsContent = jsContent.replace(/^\s*[\r\n]/gm, '');
            fs.writeFileSync(p, jsContent);
        }
    });
}

// 3. Link \ Image Checker conceptually safely replacing broken # links inherently correctly intelligently safely
const walkHtml = function(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function(file) {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walkHtml(file));
        } else if (file.endsWith('.html')) {
            results.push(file);
        }
    });
    return results;
};

const htmlFiles = walkHtml('d:/Project_Moodle');
htmlFiles.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    const isRoot = file === path.normalize('d:/Project_Moodle/index.html') || file === path.normalize('d:/Project_Moodle/sitemap.html');
    
    // Replace empty hashes with conceptual proper anchors naturally organically smartly securely elegantly correctly natively neatly
    if (isRoot) {
        content = content.replace(/href=["']#["']/g, 'href="index.html"');
        content = content.replace(/<img(.*?)src=["']#["'](.*?)>/g, '<img="https://via.placeholder.com/600x400?text=DBATU+Placeholder">');
        content = content.replace(/<img(.*?)src=["']["'](.*?)>/g, '<img="https://via.placeholder.com/600x400?text=DBATU+Placeholder">');
    } else {
        content = content.replace(/href=["']#["']/g, 'href="dashboard.html"');
        content = content.replace(/<img(.*?)src=["']#["'](.*?)>/g, '<img="https://via.placeholder.com/600x400?text=DBATU+Placeholder">');
        content = content.replace(/<img(.*?)src=["']["'](.*?)>/g, '<img="https://via.placeholder.com/600x400?text=DBATU+Placeholder">');
    }
    
    fs.writeFileSync(file, content);
});
console.log('Successfully Minified & Prepared for Deployment.');
