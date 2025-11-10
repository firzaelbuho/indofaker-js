rm -rf dist dist-cjs
npm run build
npm run finish:cjs
ls dist


npm version patch
npm publish --access public
