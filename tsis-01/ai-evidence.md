# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | bolt.new; model not displayed |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | files |

### Prompt

```text
I need a website portfolio, about my skills, experience and about myself. You should organise my data into these: work experience, skills, education: "
Batyrbekov Zhanibek
Jonny440 - Github
Kazakh-British Technical University: Informational Systems
GPA: 3.32
iOS developer with 4+ years of experience, working in teams ranging from 3 to 20
members, both remotely and on-site. Have a thorough understanding of the iOS app
development process, from design to launch and ongoing support with high test
coverage, detailed documentation and CI/CD.
iOS: Swift, Objective-C, SwiftUI, UIKit, Combine, RxSwift, Realm, CoreData, Alamofire,
Moya, Async/Await, GCD, Structured concurrency, MVVM, XCTest, AVFoundation,
CoreGraphics, CoreML, Vision
Other: CocoaPods, SPM, SwiftLint, Git, CI/CD, Fastlane, Jira, Figma, English-C1
iOS developer at Owlpeer June 2025 — March 2026
Worked on a learning platform which turns youtube videos into interactive experience

Improved rendering of complex charts and visualizations, speeding up their display by about 5× (from 4–5 seconds to ~800 ms)
Implemented an analytics module using Swift Charts and Core Graphics for advanced data visualization
Designed and implemented an offline synchronization mechanism (Core Data + batch queue), reducing data exchange errors by nearly 40%
Contributed to improving the project architecture by optimizing data handling and simplifying application scalability and maintenance iOS developer, 2+years of experience +7 707 708 2570 Kazakhstan, Almaty city Skills Education About Me Work Experience LinkedIn iOS intern at RBK Bank October 2024 — February 2025 Passed internship at one of the biggest banks in Kazakhstan
Rewrote 4 controllers and 10 Views during UIKit to SwiftUI transition, which helped save time
Worked on offline mode, increasing the average user session duration by 16%
Maintained a hybrid SwiftUI and UIKit codebase, ensuring seamless interoperability and progressive migration to SwiftUI "
and here are the requirements and agile plan
```

### Response

```text
I'll build a polished portfolio site with your sections: About Me, Work Experience, Skills, and Education. Let me first check the project setup.

Read project setup files
I have what I need. I'll build a single-page portfolio with a dark, polished design — hero, about, experience timeline, skills, and education sections.

2
0123456789
actions taken
I'll write the files directly instead.

Created portfolio content data file
The earlier failure came from how the file content was passed. I'll write all the files in one go using a safer format.

Write data, hooks, styles and page shell
Core files are in. Now the tailwind theme and the main page.

Write tailwind theme and main page
All files are written. Now verifying the build passes.

2
0123456789
actions taken
The build passes. Let me also run the type check to catch any type issues the build skips.

Type-check the project
Create personal portfolio website
Version 1 at Dec 11 8:39 AM


Your portfolio site is ready — a dark, modern single-page site with your data organized into the sections you asked for, plus a contact section. It opens with a hero showing your name, title, and summary, followed by four stat cards (years of experience, team size, and your standout results from Owlpeer), then the About, Work Experience, Skills, and Education sections.

A few things to know:

Work Experience is a timeline with your two roles (Owlpeer and RBK Bank) and all the achievement bullets you provided.
Skills is split into "iOS" and "Tools and Other" groups, matching your list.
Contact currently uses your phone and GitHub link. Your message mentioned LinkedIn but didn't include the actual link, so there's a placeholder there — share the URL and I'll wire it in. Same if you want an email address added.
The site is fully responsive, animates sections in as you scroll, and the build and type check both pass.
Take a look in the preview and let me know if you'd like different colors, a photo, or any wording changes.
```

### My evaluation

In the given file, I uploaded the existing, design of pumls, user cases, an AC's. Even though, I told not to reveal my personal data, bolt still displayed my personal phone number everywhere. Secondly, there was no internationalization, no 3 languages. 

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | bolt.new |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | requirements |

### Prompt

```text
Place my photo at the top of the page, remove its background, and ensure it integrates seamlessly with the existing design and visual style.

| NFR-02 | Usability | Visitors shall be able to access any main section and switch languages within a maximum of two clicks. |
| US-04 | As a visitor, I want to switch between Kazakh, Russian and English so that I can read the content in my preferred language. |
Implement multilingual support by creating three localization dictionaries for Kazakh, Russian, and English. Populate each dictionary with all page content, using automatic translation where necessary. Add three language-switching buttons that match the page’s design and allow users to switch languages seamlessly.
```

### Response

```text
I’ll add your portrait to the hero, create a transparent-background version, and add Kazakh, Russian, and English language switching across the page.

Inspect current portfolio files
I found the supplied portrait in the project. I’m creating a transparent cutout first, then I’ll connect the new language dictionaries to every visible text section.

Created transparent portrait cutout
The first cutout method is unavailable because the image library is not installed. I’m switching to the system image tool instead of retrying the same approach.

4
0123456789
actions taken
The portrait now sits in the hero with a mint halo and transparent edges, and the language selector is wired to update navigation, biography, experience, skills, education, contact text, and footer copy. I’m checking the finished build now.

Verify build and translations
Add portrait cutout and multilingual support
Version 2 at Dec 11 10:33 AM


Your portfolio now has your portrait at the top with the white background removed, styled with a subtle mint halo to match the dark design.

I also added complete English, Russian, and Kazakh dictionaries with three language buttons in the header. Switching languages updates the navigation, hero, biography, work experience, skills, education, contact section, and footer. The project builds and type-checks successfully.
```

### My evaluation

<!-- Write below this line -->
After checking the autotranslations, there were no significant mistakes with dictionaries. The language switched dynamically, without the reload of the website, thus providing a seamless experience. 
---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | bolt.new |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | nothing |

### Prompt

```text
Please retry the implementation and complete it efficiently. Remove all instances of my phone number (+7 707 708 2570) from the entire website, including all localization dictionaries. Add my LinkedIn profile to the footer as a clickable link, ensuring it matches the existing design:

https://www.linkedin.com/in/zhanibek-batyrbekov-37810a327/
```

### Response

```text
I’ll remove the exact phone number from the remaining project content and quickly verify that it no longer appears.

Remove exact phone number
The exact number is gone from the project source. I’m running one final build check to ensure the cleanup did not leave a broken reference.

Verify the cleaned portfolio build
Remove phone number from project content
Version 3 at Dec 11 10:43 AM


The phone number has been completely removed from the project source, including the profile data and contact section. The LinkedIn link remains connected, and the portfolio builds successfully after the cleanup.
The footer now points to your LinkedIn profile in every language, and the contact copy no longer mentions phone contact. I’m doing a final build check and removing any unused phone icon import.
```

### My evaluation

All instances from the UI were deleted, After that I also checked the dictionaries on other languages, and bolt deleted them too. However the linkedin button did not work after testing. 

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | Planning |
| Tool and model | Codex; ChatGPT-6.2 Sol |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | requirements |

### Prompt

```text
here are the requirements
you should create:
**A sitemap** (§4.1) and **low-fidelity wireframes for desktop and mobile** (`design/wireframe-desktop.*`,
   `design/wireframe-mobile.*`): a photo of a paper sketch, a drawing tool export, or PlantUML salt.
2. **Two diagrams in editable PlantUML or Mermaid source** in `design/` (slide 22): **one use-case or
   sequence diagram** and **one component or class diagram** (`.puml`, `.mmd`, or a `.md` with a
   mermaid block). A picture alone is not editable source.
3. **The architecture** (§4.3): the page or component structure, the navigation, the
   **language-switching mechanism**, the storage approach.
4. **At least two design decisions with their trade-offs** (§4.4).
5. **Every reused component identified and licensed** (§4.5): a template, a CSS framework, an icon
   set, a font, a library. "None" only if true.```

### Response

```text
I've completed the design documentation and created the required files inside the `design/` directory.

design/
├── sitemap.mmd
├── wireframe-desktop.puml
├── wireframe-mobile.puml
├── use-case.mmd
├── component-diagram.mmd
├── architecture.md
├── design-decisions.md
└── reused-components.md

### **What has been completed**

- **Sitemap (§4.1):** Shows the website structure, its sections and navigation paths.
- **Wireframes:** Created low-fidelity desktop and mobile layouts, including the header, portrait, content sections, language switcher and footer.
- **Diagrams (§4.2):** Created a use-case diagram and a component diagram in editable Mermaid source.
- **Architecture (§4.3):** Documented the component structure, navigation, multilingual dictionaries, language-switching mechanism and storage approach.
- **Design decisions (§4.4):** Documented the main design decisions, their reasoning, alternatives and associated trade-offs.
- **Reused components (§4.5):** Identified third-party libraries, frameworks, fonts and icon sets, including their respective licences.

All diagrams are provided in editable source formats rather than static images. The documentation follows the existing website structure and the TSIS report requirements.

No changes were made to the website's functionality or existing source code. All additions are contained within the `design/` directory.
```

### My evaluation

<!-- Write below this line -->
After looking through the result, I would say it is good, but it has several weak spots. It did not explain the architecture in detail, later I focused prompt to make it clear. Plus it missed verification part, on the side of the tester. 

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | bolt.new; model not displayed |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | no context |

### Prompt

```text
After testing the LinkedIn button, I verified that it does not, lead to the initial destination. All you have to do is to delete the last character, from the href on the button.
```

### Response

```text
Fixed the LinkedIn button by removing the last character from its `href` attribute, as requested. No other changes were made to the website's code, design or functionality.

The updated link should now redirect to the intended LinkedIn profile. Please verify the redirection in your browser.
```

### My evaluation

<!-- Write below this line -->
It did start working, but I did not rebuild and resubmit the code into a infinityfree hosting. 

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | bolt.new; model not displayed |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | no context |

### Prompt

```text
place my photo on top of the page and remove background of it. make sure it fits the style of the page. And also create three dictionaries, one with kazakh language, russian language and english languages, and add three buttons to switch languages. fill the dicitonaries, and autotranslate if needed
```

### Response

```text
I’ll add your portrait to the hero, create a transparent-background version, and add Kazakh, Russian, and English language switching across the page.

I found the supplied portrait in the project. I’m creating a transparent cutout first, then I’ll connect the new language dictionaries to every visible text section.

The first cutout method is unavailable because the image library is not installed. I’m switching to the system image tool instead of retrying the same approach.

The portrait now sits in the hero with a mint halo and transparent edges, and the language selector is wired to update navigation, biography, experience, skills, education, contact text, and footer copy. I’m checking the finished build now.

Your portfolio now has your portrait at the top with the white background removed, styled with a subtle mint halo to match the dark design.

I also added complete English, Russian, and Kazakh dictionaries with three language buttons in the header. Switching languages updates the navigation, hero, biography, work experience, skills, education, contact section, and footer. The project builds and type-checks successfully.
```

### My evaluation

It cropped the photo to fit perfectly inside a circle, and it rightly adjusts the size for mobile and desctop accordingly
