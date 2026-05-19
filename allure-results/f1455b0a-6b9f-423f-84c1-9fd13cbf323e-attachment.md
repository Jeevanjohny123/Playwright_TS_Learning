# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: draganddropFrames.spec.ts >> Drag and drop
- Location: tests\draganddropFrames.spec.ts:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.dragTo: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('iframe').nth(3).contentFrame().locator('img[alt="The peaks of High Tatras"]')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - banner [ref=e3]:
      - generic [ref=e7]:
        - generic:
          - generic:
            - generic:
              - button [ref=e8] [cursor=pointer]
              - textbox "Search..." [ref=e9]
          - link "pinterest" [ref=e10] [cursor=pointer]:
            - /url: https://in.pinterest.com/globalsqa/
          - link "twitter" [ref=e11] [cursor=pointer]:
            - /url: https://twitter.com/Global_SQA
          - link "linkedin" [ref=e12] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/globalsqa
          - link "google" [ref=e13] [cursor=pointer]:
            - /url: https://plus.google.com/103761557396023531439/posts
          - link "facebook" [ref=e14] [cursor=pointer]:
            - /url: https://facebook.com/globalsqa
          - generic [ref=e16]: contact@globalsqa.com
      - generic [ref=e19]:
        - link "GlobalSQA" [ref=e22] [cursor=pointer]:
          - /url: https://www.globalsqa.com/
          - img "GlobalSQA" [ref=e23]
        - generic [ref=e24]:
          - list:
            - listitem [ref=e25]:
              - link "About" [ref=e26] [cursor=pointer]:
                - /url: https://www.globalsqa.com/about/
            - listitem [ref=e27]:
              - link "CheatSheets" [ref=e28] [cursor=pointer]:
                - /url: https://www.globalsqa.com/cheatsheets/
            - listitem [ref=e29]:
              - link "Free Ebooks" [ref=e30] [cursor=pointer]:
                - /url: https://www.globalsqa.com/free-ebooks/
                - text: Free Ebooks
            - listitem [ref=e32]:
              - link "Tester’s Hub" [ref=e33] [cursor=pointer]:
                - /url: https://www.globalsqa.com/testers-hub/
                - text: Tester’s Hub
              - text:  
            - listitem [ref=e35]:
              - link "Contact Us" [ref=e36] [cursor=pointer]:
                - /url: https://www.globalsqa.com/contact-us/
      - text:    
    - generic [ref=e37]:
      - generic [ref=e41]:
        - generic [ref=e42]:
          - link "Home" [ref=e43] [cursor=pointer]:
            - /url: https://www.globalsqa.com/
            - generic [ref=e44]: Home
          - link "Demo Testing Site" [ref=e45] [cursor=pointer]:
            - /url: https://www.globalsqa.com/demo-site/
            - generic [ref=e46]: Demo Testing Site
          - link "Drag And Drop" [ref=e47] [cursor=pointer]:
            - /url: https://www.globalsqa.com/demo-site/draganddrop/
            - generic [ref=e48]: Drag And Drop
        - heading "Drag And Drop" [level=1] [ref=e50]
      - generic [ref=e53]:
        - generic [ref=e54]:
          - generic [ref=e55]:
            - heading "Interaction" [level=4] [ref=e56]
            - list [ref=e58]:
              - listitem [ref=e59]:
                - link "Sortable" [ref=e60] [cursor=pointer]:
                  - /url: https://www.globalsqa.com/demo-site/sorting/
                  - generic [ref=e61]: Sortable
              - listitem [ref=e62]:
                - link "Drag And Drop" [ref=e63] [cursor=pointer]:
                  - /url: https://www.globalsqa.com/demo-site/draganddrop/
                  - generic [ref=e64]: Drag And Drop
              - listitem [ref=e65]:
                - link "Select Elements" [ref=e66] [cursor=pointer]:
                  - /url: https://www.globalsqa.com/demo-site/select-elements/
                  - generic [ref=e67]: Select Elements
              - listitem [ref=e68]:
                - link "Draggable Boxes" [ref=e69] [cursor=pointer]:
                  - /url: https://www.globalsqa.com/demo-site/draggableboxes/
                  - generic [ref=e70]: Draggable Boxes
              - listitem [ref=e71]:
                - link "DropDown Menu" [ref=e72] [cursor=pointer]:
                  - /url: https://www.globalsqa.com/demo-site/select-dropdown-menu/
                  - generic [ref=e73]: DropDown Menu
          - generic [ref=e74]:
            - heading "Widgets" [level=4] [ref=e75]
            - list [ref=e77]:
              - listitem [ref=e78]:
                - link "Tooltip" [ref=e79] [cursor=pointer]:
                  - /url: https://www.globalsqa.com/demo-site/tooltip/
                  - generic [ref=e80]: Tooltip
              - listitem [ref=e81]:
                - link "Sliders" [ref=e82] [cursor=pointer]:
                  - /url: https://www.globalsqa.com/demo-site/sliders/
                  - generic [ref=e83]: Sliders
              - listitem [ref=e84]:
                - link "Spinner" [ref=e85] [cursor=pointer]:
                  - /url: https://www.globalsqa.com/demo-site/spinner/
                  - generic [ref=e86]: Spinner
              - listitem [ref=e87]:
                - link "DatePicker" [ref=e88] [cursor=pointer]:
                  - /url: https://www.globalsqa.com/demo-site/datepicker/
                  - generic [ref=e89]: DatePicker
              - listitem [ref=e90]:
                - link "Progress Bar" [ref=e91] [cursor=pointer]:
                  - /url: https://www.globalsqa.com/demo-site/progress-bar/
                  - generic [ref=e92]: Progress Bar
              - listitem [ref=e93]:
                - link "Dialog Boxes" [ref=e94] [cursor=pointer]:
                  - /url: https://www.globalsqa.com/demo-site/dialog-boxes/
                  - generic [ref=e95]: Dialog Boxes
              - listitem [ref=e96]:
                - link "Auto Complete" [ref=e97] [cursor=pointer]:
                  - /url: https://www.globalsqa.com/demo-site/auto-complete/
                  - generic [ref=e98]: Auto Complete
              - listitem [ref=e99]:
                - link "Accordion And Tabs" [ref=e100] [cursor=pointer]:
                  - /url: https://www.globalsqa.com/demo-site/accordion-and-tabs/
                  - generic [ref=e101]: Accordion And Tabs
          - iframe [ref=e103]:
            - iframe [ref=f12e1]:
              - generic [ref=f15e2]:
                - link "Advertisement" [ref=f15e4] [cursor=pointer]:
                  - /url: https://ad.doubleclick.net/pcs/click?xai=AKAOjsuSGbeVPiivIrnYQ8lJZQWlcXhqMvCAzZkqId27veSTsG3LAqgKsjSRaA1j9bDIvV0KHNZio7bXZeAXyXQXnT8FjlbvwN-PTG5Mb3jwIxsvJP9fM9w4lq4rkhiUsi1u7BLsgWZ6o76p-TsoYWlzcWeRpcTYf7w_5dWXvXjHnbZHghKa3IYmpc6MQZl8lGgGc1tabB0AKYEBHm0qerQwlE-dxtAipNJ53MPeAomPGBqY90yXsvAyO3XuTF4GhG8P1wtHXWRKkI9UpAA6NGykrb1-yvkTmpSkbbn2jKJhsTLQ6OvlBsKN8hm10mpwAKqVzjZEU41XRWKREXkQOFC5uFfOqyWbODdUeq1cc9VwI7mBsR43qf0xJhm8xziEr7mnPF9p_3quipRnzljRBYsBHl9gJ_UoqQsrBGW5TfaGBsDq6CqBCWjMnBHobx5kezDDjLtR31huXARXaL7B4upVb3s2sI0N9zQjhTtg-R-bKZe6ynzFMQ1x78FW57XZnCqtgiSvGGqbYfKLUkQAZO5a3TIwsrAHM7JcMlddH3HJb1UE9AyJ2FTOvHnOmIyFqEQOew5aVvFr9iy4SiPaBa6Zgip4VkloTh6svSs0Ptls-n4J5-srDXVFnYwUM5XuEA6fJqybKRKZjvXNpFKtF57ZQL2GPSe1Rv3cS9xALY_iOp9aPwg2bxClQqROkb4k-7MG5GYsMv4FHPgCKteyrSs7VjrkjI4i8U117EOF6iERGUSHXZHNvKFcgikXx7DxmuWEmhtDiusDbzMYFQb1mMlOOiCbjlMlp3bEtZWPRWnCn9qoyuIk6FJ8k-KzZJ7vo007Lk9-mTEbVYCtsUQ0EsKYO9Y0P1q8IXhde8V3Ig0XLuzQBWhaxHqn6ul8yB6n2e-DU_RbbBtjQGmRkQeZ7NvopAB-x3pp24s-txRQMvKcVmU-DDcUxdHS9OfycnULxgRiJPlbRkMo_QYe9MiWLwFcdkDw4oG70aBfHPMWX3YeVuwahJSPT_BfK3S8zGNNC9mi_NyCSCzBSQ6yk_9JhYSfGWyohR2buPOObSgqhnL6UdCnTxfvS-XjdB_VO8bcLEhBEY7grs7gbN4YKhOtpkpemvbAbTqEuhmTjVITthOfNx1qxiBqvO8Nw-A9F3oB2Jomtu3a_MAHo6buU-QjTt1jJ9bYOgxkNtBPjzOmcNMVy8CV8TcoCvRNUzDUjGD1Jr-GPqtQLY6ltoR064CvgSvvNsTwI04ltoGJUadXb2QH7FrBpX_wyUUSosnB5QvBJALzwSAl5MzAgkRTZOireW9kIGQKwOM2TJRj8_9w3rxddK3jkenSJQmHJ0lWB0KV180KFThAgYSuOQbJYe18Z4VBEB00J7pWfSYwLGp9x4JCclQ_CbxxVK4quyHaQ1AUiiwbGWcRTtDJ5EK0ej4RjOT9846mdjmYMjnBjSMCrp_OdaWecF0bCy0WwT_5E1JQp9tQNttvd2_mUfi7ixIib4GxOENTKk1L9NgrNW_9SAmgzlaY1W6G-hjXDEwcYtL3IO_zAVBUGu0-oQFSeOdN-FjAvoE9wToy-OSRoja1XL_yPIWrDa9Kz450LWBwZaR_G0jpdIcosD-UOP7ojqLs7wx8sKtJE-TuOSSB4nLS6k0aJv2MfKVBBMGgcqNE8lTBj2siHy1YS9LdEwU2&sai=AMfl-YRxuqO-NhDAOHS5ZByop6-QLS49902fVjE0s4Gfu5GjcIuIt7lfnI8bj487zYXuChyOKRLKJlBDchjBUtZVpey-qoRDgOH3R0IEoccc-BteLkH6GnVMEJpJwa1O1-h-tWszx-P1kvBkqNaWnKn15GqyUNDmWkKkR19IkoVcU_mwL16vzXeYhS_tw8G0XBQPnPWb2HauUZA1uf43owoHXvySU3eLaKhy1lWXqXts-jOG7O6yPF93tTRUrykjn9uWtMVexxgLgM727x8b46rNInQpRhsnCzkHVs-OqJa1OzAAROPWSDG70cBZb3hGsZVZfSmmYngGW8C1yCICADw0YNEAQxnrEILzAXd_EqNpsiu6m-rs8aE5R7DIb-30te6GxCUyNUZNkXzvm0mYv3xHC4wLlQ0mtDVrSOoTVakY2lKD4ajSSp-P0s2qNgpGjzO5kJjLPSKHHRdnZpW51zs6KmLesxHnsO1RxctOH5JJizLcNu8Y1Fwyr9bUlbTF716pIDAAPBWg4pZSPJBdHE1PMLEo0n7GFS87C-9YNGDVkik6a73pO0wq0XCgNDMfHrhxs5FEJZN35QbSY5nuVrqc5oUrSSaDKSRlYRTlH7GBab1WhqXtVZflvoF5UT52BJDF6r7tE0F1p8jo4P4l5wsMAyniNGYfGL-njAB5gXwgQP5_maq4k6a4Q4sdKG3iwOZBES0IdFW7lWYbRONWUvuuW9YVfLRXq7lzXP6JNqZrjDX9FW6Sz3rK7zEIZEgZ5IYZNLnJMW4VcTHhvBV1EeQI6rTHrJ4NSbRCix4h4AaA_FLe43VPaapSAvjuPGxOkLbxrmI-AL5TgD_m4H-gk9OSnVPJ1qiTwQDPrd58v6wE&sig=Cg0ArKJSzLt9fL4j01M6&fbs_aeid=%5Bgw_fbsaeid%5D&crd=aHR0cHM6Ly9kaXNjb3ZlcmFzci5jb20&urlfix=1&adurl=https://www.discoverasr.com/en/offers/asr-advance-purchase%3Futm_source%3DDV360%26utm_medium%3DDisplayRemarketing%26utm_campaign%3DAWOAPVietnam%26dclid%3D%25edclid!%26gad_source%3D7%26gad_campaignid%3D23588623837
                  - img "Advertisement" [ref=f15e5]
                - generic [ref=f15e6]:
                  - generic:
                    - img [ref=f15e10] [cursor=pointer]
                    - button [ref=f15e12] [cursor=pointer]:
                      - img [ref=f15e13]
          - generic:
            - iframe
          - generic [ref=e106]:
            - heading "These are topics related to the article that might interest you" [level=2] [ref=e108]: Discover more
            - link "Software" [ref=e109] [cursor=pointer]:
              - generic "Software" [ref=e110]
              - img [ref=e112]
            - link "Programming" [ref=e114] [cursor=pointer]:
              - generic "Programming" [ref=e115]
              - img [ref=e117]
            - link "Development Tools" [ref=e119] [cursor=pointer]:
              - generic "Development Tools" [ref=e120]
              - img [ref=e122]
            - link "Data Management" [ref=e124] [cursor=pointer]:
              - generic "Data Management" [ref=e125]
              - img [ref=e127]
            - link "Emails" [ref=e129] [cursor=pointer]:
              - generic "Emails" [ref=e130]
              - img [ref=e132]
            - link "Email" [ref=e134] [cursor=pointer]:
              - generic "Email" [ref=e135]
              - img [ref=e137]
            - link "software" [ref=e139] [cursor=pointer]:
              - generic "software" [ref=e140]
              - img [ref=e142]
            - link "Data Analytics" [ref=e144] [cursor=pointer]:
              - generic "Data Analytics" [ref=e145]
              - img [ref=e147]
        - generic [ref=e150]:
          - list [ref=e151]:
            - tab "Photo Manager" [ref=e152] [cursor=pointer]
            - tab "Accepted Elements" [ref=e153] [cursor=pointer]
            - tab "Propagation" [ref=e154] [cursor=pointer]
          - paragraph [ref=e157]:
            - iframe [ref=e158]:
              - generic [active] [ref=f1e1]:
                - generic [ref=f1e2]:
                  - list [ref=f1e3]:
                    - listitem [ref=f1e4]:
                      - heading "High Tatras" [level=5] [ref=f1e5]
                      - img "The peaks of High Tatras" [ref=f1e6]
                      - link "View larger" [ref=f1e7] [cursor=pointer]:
                        - /url: images/high_tatras.jpg
                      - link "Delete image" [ref=f1e8] [cursor=pointer]:
                        - /url: link/to/trash/script/when/we/have/js/off
                    - listitem [ref=f1e9]:
                      - heading "High Tatras 2" [level=5] [ref=f1e10]
                      - img "The chalet at the Green mountain lake" [ref=f1e11]
                      - link "View larger" [ref=f1e12] [cursor=pointer]:
                        - /url: images/high_tatras2.jpg
                      - link "Delete image" [ref=f1e13] [cursor=pointer]:
                        - /url: link/to/trash/script/when/we/have/js/off
                    - listitem [ref=f1e14]:
                      - heading "High Tatras 3" [level=5] [ref=f1e15]
                      - img "Planning the ascent" [ref=f1e16]
                      - link "View larger" [ref=f1e17] [cursor=pointer]:
                        - /url: images/high_tatras3.jpg
                      - link "Delete image" [ref=f1e18] [cursor=pointer]:
                        - /url: link/to/trash/script/when/we/have/js/off
                    - listitem [ref=f1e19]:
                      - heading "High Tatras 4" [level=5] [ref=f1e20]
                      - img "On top of Kozi kopka" [ref=f1e21]
                      - link "View larger" [ref=f1e22] [cursor=pointer]:
                        - /url: images/high_tatras4.jpg
                      - link "Delete image" [ref=f1e23] [cursor=pointer]:
                        - /url: link/to/trash/script/when/we/have/js/off
                  - heading "Trash Trash" [level=4] [ref=f1e25]:
                    - generic [ref=f1e26]: Trash
                    - text: Trash
                - generic [ref=f1e27]:
                  - paragraph [ref=f1e28]: You can delete an image either by dragging it to the Trash or by clicking the trash icon.
                  - paragraph [ref=f1e29]: You can "recycle" an image by dragging it back to the gallery or by clicking the recycle icon.
                  - paragraph [ref=f1e30]: You can view larger image by clicking the zoom icon. Selenium Practice dialog widget is used for the modal window.
            - insertion [ref=e159]
    - generic:
      - insertion:
        - iframe [ref=e161]:
          
    - generic [ref=e162]:
      - generic [ref=e164]:
        - generic [ref=e165]:
          - heading "Footer Widget Area 1" [level=3] [ref=e166]
          - paragraph [ref=e167]:
            - link "Assign a widget to this area now." [ref=e168] [cursor=pointer]:
              - /url: https://www.globalsqa.com/wp-admin/widgets.php
        - generic [ref=e169]:
          - heading "Footer Widget Area 2" [level=3] [ref=e170]
          - paragraph [ref=e171]:
            - link "Assign a widget to this area now." [ref=e172] [cursor=pointer]:
              - /url: https://www.globalsqa.com/wp-admin/widgets.php
        - generic [ref=e173]:
          - heading "Footer Widget Area 3" [level=3] [ref=e174]
          - paragraph [ref=e175]:
            - link "Assign a widget to this area now." [ref=e176] [cursor=pointer]:
              - /url: https://www.globalsqa.com/wp-admin/widgets.php
        - generic [ref=e177]:
          - heading "Footer Widget Area 4" [level=3] [ref=e178]
          - paragraph [ref=e179]:
            - link "Assign a widget to this area now." [ref=e180] [cursor=pointer]:
              - /url: https://www.globalsqa.com/wp-admin/widgets.php
      - generic [ref=e185]:
        - link "pinterest" [ref=e186] [cursor=pointer]:
          - /url: https://in.pinterest.com/globalsqa/
        - link "twitter" [ref=e187] [cursor=pointer]:
          - /url: https://twitter.com/Global_SQA
        - link "linkedin" [ref=e188] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/globalsqa
        - link "google" [ref=e189] [cursor=pointer]:
          - /url: https://plus.google.com/103761557396023531439/posts
        - link "facebook" [ref=e190] [cursor=pointer]:
          - /url: https://facebook.com/globalsqa
        - generic [ref=e191]:
          - text: "Website Designed & Developed by :"
          - link "GlobalSQA" [ref=e192] [cursor=pointer]:
            - /url: https://www.globalsqa.com
  - insertion [ref=e195]:
    - iframe [ref=e198]:
      - generic [ref=f14e3]:
        - button [ref=f14e4]:
          - img [ref=f14e5]
        - generic [ref=f14e7]:
          - generic [ref=f14e9]:
            - generic [ref=f14e13]:
              - generic:
                - generic:
                  - generic:
                    - button "Pause video":
                      - img
              - button "Unmute video" [ref=f14e15] [cursor=pointer]
            - button "Replay" [ref=f14e23]:
              - img [ref=f14e25] [cursor=pointer]
            - img [ref=f14e30]
          - button "Learn more" [ref=f14e37] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect, Page } from '@playwright/test';
  2  | 
  3  | test('Drag and drop', async({page})=>{
  4  |     await page.goto('https://www.globalsqa.com/demo-site/draganddrop/');
  5  |     
  6  |     const frame=page.frameLocator('iframe').nth(3);
  7  |     const source=frame.locator('img[alt="The peaks of High Tatras"]');
  8  |     const target=frame.locator('div[id="trash"]');
> 9  |     await source.dragTo(target);
     |                  ^ Error: locator.dragTo: Test timeout of 30000ms exceeded.
  10 |     await page.waitForTimeout(2000);
  11 |     // for(const frame of allFrames){
  12 |     //     console.log(frame.url());
  13 |     // }
  14 | });
```