# Archive.ph Opener

A minimal Chrome extension that opens the current page on archive.ph with one click.

![Archive.ph result](screenshots/step3-store.png)

## Install

**[Chrome Web Store](https://chrome.google.com/webstore/detail/archiveph-opener)** (pending review)

Or manually: clone this repo, go to `chrome://extensions/`, enable Developer mode, click "Load unpacked", select the folder.

## How It Works

Click the extension icon on any page. It opens `archive.ph/newest/{url}` in a new tab, which redirects to the most recent snapshot. If none exists, archive.ph offers to create one.

Skips automatically if you're already on archive.ph.

## Privacy

- No data collection
- No tracking
- `activeTab` permission only (reads URL when you click)

## License

MIT
