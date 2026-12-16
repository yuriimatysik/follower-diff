# Follower Diff

Chrome extension. It takes a snapshot of your X followers. The next scan shows who followed and who unfollowed you.

A fork of [Sterlites/X-Tracker](https://github.com/Sterlites/X-Tracker) (MIT), based on commit `41eca2a`. Not affiliated with X Corp.

## Встановлення

1. Відкрий [Releases](https://github.com/yuriimatysik/follower-diff/releases/latest) і завантаж `follower-diff-1.0.0.zip`.
2. Розпакуй у постійну папку. Chrome читає розширення з неї, тому папку не видаляй.
3. Відкрий `chrome://extensions`.
4. Увімкни **Developer mode** (праворуч угорі).
5. Натисни **Load unpacked** і вибери розпаковану папку з `manifest.json`.
6. Закріпи іконку **Follower Diff** і онови відкриті вкладки x.com.

**Оновлення:** спершу **Export** → **Full archive backup**. Потім заміни файли в тій самій папці і натисни **Reload** у `chrome://extensions`. Інша папка означає порожню історію.

## Як користуватися

1. Увійди в x.com. Натисни іконку, справа відкриється панель.
2. Натисни **Add**, потім **Detect Active Logged-In X Account**, потім **Save Account**.
3. Натисни **Scan Followers**. Відкриється вкладка, яка скролить список. Не перемикайся з неї до кінця.
4. Перший скан лише запам'ятовує список. Наступні показують різницю у вкладках **Unfollowers** і **New**.

## Install (English)

Download the zip from Releases, unzip it, open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked** and pick the folder with `manifest.json`.

## When a scan says "partial"

A partial scan never changes your saved list, so it cannot create false unfollowers.
A scan counts as complete when it collects the number on your profile, or X marks the end of the list and the scan misses at most 3% (at least 2 accounts).
The counter often includes accounts that the list does not return. The 3% limit is a guess and was not tuned on live data.
Inside that limit, an account the scroll missed can show up as an unfollower.

If every scan says partial, the end-of-list mark that the code expects may differ on live X. Open an issue with the log from the **Logs** tab.

## Privacy and risk

- Data stays in your browser. The extension sends nothing to any server.
- It does not read cookies or tokens, and it does not follow, unfollow or post.
- Avatars load from `pbs.twimg.com` and `abs.twimg.com`.
- The extension reads the responses that X loads, and it scrolls the list for you. X restricts automation, so your account can be limited. Use it at your own risk.

## Known limits

- If X data capture fails and the page is read directly, a renamed follower can show as one unfollower and one new follower.
- Big accounts take minutes per scan.

## Changes from upstream

- Fixed: short lists no longer block the diff forever; an incomplete scan without a profile counter no longer creates false unfollowers.
- Removed: scan resume (stale checkpoints hid real unfollowers), auto-scan, passive capture, "Check Reasons", install scripts, the `tabs` permission.
- Added: an image source limit in the content security policy.

## Tests

```
node tests/core.test.mjs
```
