# MoveAbility - Mobility for Everyone

MoveAbility is a responsive website about mobility-aid access, inclusive communities and coordinated support.

## 1. Website features
- Responsive navigation menu for desktop and mobile
- About Us and Contact popups
- Mobility aid information cards
- Searchable beneficiary directory
- Contribution interest form
- Personal fitting assessment form
- Distribution steps and handover form
- On-page confirmation messages and scroll animations

## 2. Project files
- `index.html` - contains the website content and page structure
- `style.css` - controls colours, fonts, spacing, layout and mobile design
- `script.js` - controls menu buttons, forms, search, popups and messages
- `images/` - folder for image files, if local photographs are added

## 3. How to run the website
1. Keep `index.html`, `style.css` and `script.js` in the same folder.
2. Open `index.html` in Chrome, Edge or another browser.
3. Or open the folder in VS Code and use the Live Server extension.

## 4. Images
The two photographs in the page are requested from Unsplash in JPEG format (`fm=jpg`). They are loaded from the internet, so an internet connection is needed to display them. The image links are kept in the `<img>` tags in `index.html`.

## 5. Important information
The forms currently work in the browser only. They show confirmation messages but do not send or save information to a server. The handover photo field only displays the selected file name; it does not upload the photo. A real campaign would need a secure backend, verified contact details, confirmed beneficiary information and approved event details. Always get permission before using a person's details or photograph.

## 6. Technologies used
HTML5, CSS3 and plain JavaScript.

## 7. Understanding the code
- In `index.html`, comments mark the main parts of the page, such as the header, hero, forms and footer.
- In `style.css`, numbered comments divide the design into sections. The responsive sections near the bottom control tablet and mobile layouts.
- In `script.js`, comments divide the code by feature. Read from top to bottom: mobile menu, contribution form, fitting form, beneficiary search, animations, handover form and popups.
