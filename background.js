chrome.runtime.onInstalled.addListener(() => {
  chrome.action.setBadgeText({
    text: "OFF",
  });
});

const extensions = "https://developer.chrome.com/docs/extensions";
const webstore = "https://developer.chrome.com/docs/webstore";

//playing around with other site and my own implementation
const khanAcademy = "https://www.khanacademy.org";

chrome.action.onClicked.addListener(async (tab) => {
  if (
    tab.url.startsWith(extensions) ||
    tab.url.startsWith(webstore) ||
    tab.url.startsWith(khanAcademy)
  ) {
    //retrieve action badge to check if extension is ON or OFF
    const prevState = await chrome.action.getBadgeText({ tabId: tab.id });
    //next state will always be the opposite
    const nextState = prevState === "ON" ? "OFF" : "ON";

    //set action badge to next state
    await chrome.action.setBadgeText({
      tabId: tab.id,
      text: nextState,
    });

    if (nextState === "ON") {
      //insert CSS file when user turns extension on
      if (tab.url.startsWith(khanAcademy)) {
        //alternative css modifications for khanacademy
        await chrome.scripting.insertCSS({
          files: ["focus-mode-khan.css"],
          target: { tabId: tab.id },
        });
      } else {
        await chrome.scripting.insertCSS({
          files: ["focus-mode.css"],
          target: { tabId: tab.id },
        });
      }
    } else if (nextState === "OFF") {
      //remove CSS file when user turns extension off
      if (tab.url.startsWith(khanAcademy)) {
        await chrome.scripting.removeCSS({
          files: ["focus-mode-khan.css"],
          target: { tabId: tab.id },
        });
      }
      await chrome.scripting.removeCSS({
        files: ["focus-mode.css"],
        target: { tabId: tab.id },
      });
    }
  }
});
