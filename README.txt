# Lab 5, Portfolio

* *Date Created*: 9 11 2025
* *Last Modification Date*: 14 11 2025
* *Lab URL*: <https://dal.brightspace.com/d2l/le/content/392458/viewContent/5070785/View>

## Authors

* [Gerardo Mora Govea](email@dal.ca) - (Creator)

## Built With

<!--- Provide a list of the frameworks used to build this application, your list should include the name of the framework used, the url where the framework is available for download and what the framework was used for, see the example below --->

* [React](https://react.dev) - Used to build the component-based front-end interface of the portfolio.
* [Vite](https://vite.dev) - Used as the development server and build tool for fast bundling.
* [Bootstrap 5](https://getbootstrap.com) - Used for layout utilities, grid system, responsive structure, and customized UI elements (buttons, cards, spacing utilities).
* [Vitest](https://vitest.dev) - Used for unit testing React components and verifying routing functionality.
* [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) - Used to test component rendering, navigation links, and 404 routing behavior.
* [JSDOM](https://github.com/jsdom/jsdom) - Used as the DOM environment for running React tests during Vitest execution.

## Acknowledgments

* Hat tip to anyone whose code was used
* Inspiration
* etc

No external code was directly copied into this project.

Accessibility:
This portfolio site was designed following the Web Content Accessibility Guidelines 
(WCAG 2.1) to ensure a usable and inclusive experience for all users. 
The following accessibility considerations were implemented:
-Semantic HTML Structure: Pages use meaningful structural elements such as <header>, <main>, <footer>, and clearly ordered heading tags (<h1>, <h2>, etc.) to support screen reader navigation.
-Color Contrast: The site uses a custom pastel green palette with sufficient contrast between background and foreground colors to maintain readability and accessibility.
-Meaningful Link Labels: Links and navigation buttons contain descriptive, context-aware text (e.g., “View My Projects” instead of “Click Here”).

Unit Testing:
This project includes client-side unit tests implemented using Vitest and React Testing Library. The goal of the tests was to verify that key components rendered correctly, routing logic behaved as expected, and the 404 page properly handled unknown routes.
The following areas were tested:
-Header Component:
Verified that all navigation links (“Home”, “About”, “Projects”) render correctly. This ensures the global navigation bar loads consistently on every page.
-Projects Page:
Tested that project cards render from the static projects.js data file. This confirms that the component correctly maps data to UI elements and that the Unity game projects display as expected.
404 Page:
Used React Router’s MemoryRouter to isolate routing logic and simulate navigation.
Confirmed:
The Home page renders when visiting.
The 404 “Not Found” page renders for unknown routes.

Error:
During setup for unit testing, I encountered an issue where npm run test failed with the message:
npm error Missing script: "test"
Even after installing Vitest and Testing Library, the test script could not be found.
Upon investigation, I discovered that I had two separate package.json files:
One inside my-portfolio/ (the actual React project)
One in the parent folder (where I mistakenly installed the testing dependencies)
Because of this:
All testing dependencies were installed outside of the real project.
The React app's package.json did not contain the "test" script or any testing tools.
Running tests inside my-portfolio failed because the test runner simply didn’t exist there.
How it was resolved
To fix the issue:
I deleted the extra package.json in the parent directory.
I moved all testing-related dependencies into the correct my-portfolio/package.json.