chrome.runtime.onInstalled.addListener(() => {
  chrome.action.setBadgeText({
    text: "OFF",
  });
});

const extensions = "https://developer.chrome.com/docs/extensions";
const webstore = "https://developer.chrome.com/docs/webstore";

chrome.action.onClicked.addListener(async (tab) => {
  if (tab.url.startsWith(extensions) || tab.url.startsWith(webstore)) {
    //retrieve action badge to check if extension is ON or OFF
    const prevState = await chrome.action.getBadgeText({ tabId: tab.id });
    //next state will always be the opposite
    const nextState = prevState === "ON" ? "OFF" : "ON";

    //set action badge to next state
    await chrome.action.setBadgeText({
      tabId: tab.id,
      text: nextState,
    });
  }
});
