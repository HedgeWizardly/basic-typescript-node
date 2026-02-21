import * as fs from 'fs';
fs.readdir("./", (err, files) => {
    if (err)
        return console.error(err);
    console.log(`Found ${files.length} files`);
});
//# sourceMappingURL=index.js.map