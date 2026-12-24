# NAS Media Requests

## Request a movie or show

- Use this skill when the user asks to get, add, download or request a movie or TV show on their NAS or media library, including from a messaging channel.

- Search Seerr first with the connector helper and match on title, year and media type. Present the match briefly when more than one plausible result exists and let the user pick.

- Skip the request and say so when `mediaInfo.status` is 5, since the title is already available. Say it is already on its way when the status is 2 or 3.

- Request a clear single match the user named without extra confirmation. For a show, ask which seasons only when the user hinted at specific seasons, otherwise request all.

- Report the result from the API response exactly, including whether it is pending approval. Never claim a download finished from a request response alone.

## Check on requests

- List recent requests with the connector helper when the user asks what is queued or whether something arrived.

- Treat a request list as the Muse user's requests. Other users' requests in Seerr may not appear.

## Available connectors

- [Seerr](~/workspace/custom-connectors/custom.seerr/CONNECTOR.md) for searching titles and placing movie and TV requests on the NAS.

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find other skills.
