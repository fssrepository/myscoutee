# MyScoutee

MyScoutee helps people meet in person through dating, work and community events.

**[Try the local UI on GitHub Pages](https://fssrepository.github.io/myscoutee-frontend/)**
· [Frontend source](https://github.com/fssrepository/myscoutee-frontend)

The demo runs entirely in your browser. To run the full app locally, clone
the project with its frontend and server submodules.

```sh
git clone --recurse-submodules https://github.com/fssrepository/myscoutee.git
```

[Local setup](guides/development/reference/tools.md#local-development) ·
[Releases](https://github.com/fssrepository/myscoutee/releases) ·
[Guides](guides/README.md)

## Downloads

### Documentation PDFs

| Document | Document version | Applies to | PDF |
|---|---:|---:|---|
| Operations Manual | 1.4.1 | MyScoutee 1.4.1 | [PDF](guides/publication/manuals/MyScoutee_Operations_Manual_EN.pdf) |
| Administrator Manual | 1.4.1 | MyScoutee 1.4.1 | [PDF](guides/publication/manuals/MyScoutee_Administrator_Manual_EN.pdf) |
| User Manual | 1.4.1 | MyScoutee 1.4.1 | [PDF](guides/publication/manuals/MyScoutee_User_Manual_EN.pdf) |
| Integration API Guide | 1.4.1 | MyScoutee 1.4.1 / client 1.6.0 | [PDF](guides/publication/manuals/MyScoutee_Integration_API_Guide_EN.pdf) |
| MCP User Guide | 1.4.1 | MyScoutee 1.4.1 / client 1.6.0 | [PDF](guides/publication/manuals/MyScoutee_MCP_User_Guide_EN.pdf) |
| Microservices Guide | 1.4.1 | KVM laboratory / eight-service assemblies | [HTML source](guides/publication/manuals/myscoutee-microservices-guide-en.html) · [PDF](guides/publication/manuals/MyScoutee_Microservices_Guide_EN.pdf) |
| Native nginx Guide | MSC-127 | nginx 1.29.6 | [README](https://github.com/fssrepository/myscoutee-nginx) · [PDF](https://github.com/fssrepository/myscoutee-nginx/blob/master/output/pdf/MyScoutee_Nginx_Guide.pdf) |

[Manual sources and PDF build instructions](guides/publication/manuals/README.md)

### Presentations

| Presentation | Version | PDF | PowerPoint |
|---|---:|---|---|
| MyScoutee Network | 1.0.0 | [PDF](guides/publication/presentations/network/MyScoutee_Network_Pitch_v1.0.0_EN.pdf) | [PPTX](guides/publication/presentations/network/MyScoutee_Network_Pitch_v1.0.0_EN.pptx) |
| MyScoutee Product | 1.0.0 | [PDF](guides/publication/presentations/product/MyScoutee_Product_Pitch_v1.0.0_EN.pdf) | [PPTX](guides/publication/presentations/product/MyScoutee_Product_Pitch_v1.0.0_EN.pptx) |

### Books

| Book | Version | English | Hungarian | Amazon |
|---|---:|---|---|---|
| [The Story, Part I — The City Between Us](guides/publication/story/books/trilogy/01-the-city-between-us/README.md) | 1.0.0 | [PDF](guides/publication/story/books/trilogy/01-the-city-between-us/MyScoutee_The_Story_Part_I_The_City_Between_Us_v1.0.0_EN.pdf) · [EPUB](guides/publication/story/books/trilogy/01-the-city-between-us/MyScoutee_The_Story_Part_I_The_City_Between_Us_v1.0.0_EN.epub) | [PDF](guides/publication/story/books/trilogy/01-the-city-between-us/MyScoutee_The_Story_Part_I_The_City_Between_Us_v1.0.0_HU.pdf) · [EPUB](guides/publication/story/books/trilogy/01-the-city-between-us/MyScoutee_The_Story_Part_I_The_City_Between_Us_v1.0.0_HU.epub) | [Kindle](https://www.amazon.com/dp/B0HFHHD2H7) |
| [The Story, Part II — The System Between Us](guides/publication/story/books/trilogy/02-the-system-between-us/README.md) | 1.0.0 | [PDF](guides/publication/story/books/trilogy/02-the-system-between-us/MyScoutee_The_Story_Part_II_The_System_Between_Us_v1.0.0_EN.pdf) · [EPUB](guides/publication/story/books/trilogy/02-the-system-between-us/MyScoutee_The_Story_Part_II_The_System_Between_Us_v1.0.0_EN.epub) | [PDF](guides/publication/story/books/trilogy/02-the-system-between-us/MyScoutee_The_Story_Part_II_The_System_Between_Us_v1.0.0_HU.pdf) · [EPUB](guides/publication/story/books/trilogy/02-the-system-between-us/MyScoutee_The_Story_Part_II_The_System_Between_Us_v1.0.0_HU.epub) | [Kindle](https://www.amazon.com/dp/B0HFHLG3TZ) |
| [A Match Is Not a Meeting](guides/publication/story/books/a-match-is-not-a-meeting/README.md) | 1.0.0 | [PDF](guides/publication/story/books/a-match-is-not-a-meeting/MyScoutee_A_Match_Is_Not_A_Meeting_v1.0.0_EN.pdf) | [PDF](guides/publication/story/books/a-match-is-not-a-meeting/MyScoutee_A_Match_Nem_Talalkozas_v1.0.0_HU.pdf) | — |

## Docker Compose

| Mode | Compose file | Registry / MCP image suffix | Automatic restart |
| --- | --- | --- | --- |
| Dev | `server/docker-compose-dev.yml` | `-dev` | Disabled |
| E2E | `server/docker-compose.e2e.yml` | `-e2e` | Disabled |
| Prod | `server/docker-compose-prod.yml` | `-prod` | `unless-stopped` |
