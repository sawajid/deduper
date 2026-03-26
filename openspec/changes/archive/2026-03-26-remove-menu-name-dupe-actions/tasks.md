## 1. Remove Default Menu Bar

- [x] 1.1 Import `Menu` from electron in `src/main.js`
- [x] 1.2 Call `Menu.setApplicationMenu(null)` inside `app.whenReady()`

## 2. Extend buildFileEntry for Name-Dupe Groups

- [x] 2.1 Add optional `sizeOverride` parameter to `buildFileEntry(filePath, group, groupDiv, sizeOverride)` in `renderer.js`
- [x] 2.2 Use `sizeOverride ?? group.size` for the size badge display inside `buildFileEntry`

## 3. Wire Delete Logic for Name-Dupe Groups

- [x] 3.1 In the delete handler inside `buildFileEntry`, detect whether this entry belongs to a name-dupe group and mutate `activeNameGroups` accordingly
- [x] 3.2 Pass the correct group reference and groupDiv when calling `buildFileEntry` for name-dupe entries so the collapse-on-fewer-than-2 logic works

## 4. Render Name-Dupe Entries with Actions

- [x] 4.1 In `renderResults`, replace the plain `<li>` construction for name-dupe file entries with a call to `buildFileEntry(f.path, nameDupeGroupProxy, div, f.size)`
- [x] 4.2 Construct a `nameDupeGroupProxy` object `{ hash: null, size: f.size, files: group.files.map(x => x.path) }` compatible with `buildFileEntry`'s group interface
