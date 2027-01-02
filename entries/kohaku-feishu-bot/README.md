# kohaku-feishu-bot

Lets colleagues talk to a KohakuTerrarium creature in Feishu (飞书), in private chats and in groups
where they @ the bot. It is adapted from [kt-qqbot](https://github.com/Kohaku-Lab/kt-qqbot).

The settings page, the replies of the bot itself and the documentation are in Simplified Chinese.

## Install

Requires KohakuTerrarium 3.0 (release candidates work) and a Feishu account that may create a custom
app (企业自建应用).

```bash
kt install @kohaku-feishu-bot
kt config node set process same   # creatures have to run in the server's own process
```

The second command is a setting of the whole installation, not of this package: it puts all
creatures of the user into the server process.

Restart KohakuTerrarium, then open Settings → 飞书机器人. The page leads through five steps: create the
app and import its permissions, enter the credentials, subscribe to messages and publish, choose a
model, start the router.

## What it does

- Connects to Feishu over its long connection, so no public address or webhook is needed.
- `feishu-router` builds one creature per person or group. Conversations never share a context.
- `feishu_feed` delivers new chat to the creature, `feishu_send` answers (text, quotes, @-mentions,
  pictures), `feishu_history` reads earlier chat of the same conversation.
- `feishu_draw` draws a picture or edits one that was sent in the chat, through the image endpoint of
  the model's provider. It is on by default; the documentation tells how to switch it off. There is no
  limit on the number of pictures: everyone who can use the bot can have it draw, on the owner's
  model quota.
- In private chats, `feishu_docs_find`, `feishu_docs_read` and `feishu_docs_change` work on the
  person's own Feishu documents, wiki pages, sheets and bases (since 0.3.4, on by default). They need
  11 more permissions of the app and the consent of each person, given by sending 文档授权. The
  creature can only propose a change: it is made after the person answers 确认修改. Nothing is deleted.
  What is read goes to the model and stays in the creature's conversation on the owner's computer.
- In private chats, 停 stops the running answer and 新对话 starts over.

## Safety

People in Feishu steer the creature, so it must not reach the computer it runs on.

- `feishu_guard` leaves only the Feishu tools named above. Files, commands, web, MCP, sub-agents,
  group and Drive tools are hidden and refused.
- KohakuTerrarium's sandbox in its strictest profile (`PURE`) is a second layer behind it.
- Neither can be switched off from the interface, a config or a restored session. A creature that
  cannot be locked gets no Feishu messages, and the settings page says why.
- Only pictures the creature generated in the same conversation can be sent.

Everyone who can find the bot in Feishu can use it, and uses the owner's model quota. Limit this with
the app's availability range in the Feishu console, or remove people and groups on the settings page.
Chat records and the App Secret are stored on the computer unencrypted; the access people give to
their documents is stored encrypted.

## Limits

- No voice, files, message cards, streaming, external groups or Lark (international).
- In groups it answers only when it is @-mentioned.
- Creatures in processes of their own (the default of 3.0) are not supported, see Install.

Full documentation in Chinese: the
[repository README](https://github.com/172908710/kohaku-feishu-bot).
