WATCH TYCOON — 20 framed Galaxy watch photos
================================================

Inside:
  www/galaxy-assets/watches/galaxy-watch-01.webp
  ...
  www/galaxy-assets/watches/galaxy-watch-20.webp

Each image is an individual crop of one watch from the supplied 20-watch sheet.
All 20 images have the same purple/cyan frame and 512x512 dimensions.

INSTALL
-------
1. Open:
   https://github.com/rusovsasha12-create/watch-tycoon-apkrr/upload/main/
2. Upload the file WATCH_TYCOON_GALAXY_WATCHES.zip to the repository root.
3. Click Commit changes.

GitHub Actions will automatically:
- validate and install all 20 watch images into www/galaxy-assets/watches/
- commit the images
- start Android debug and release APK builds.

The Galaxy case code has already been updated to load these 20 image files
in order. The new image loader expects all 20 files, so do not upload only
some of them.
