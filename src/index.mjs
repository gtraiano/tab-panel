import "./styles.css";
import "./components/Tab";
import "./components/TabPanel";

const tabTemplate = document.createElement("tab-card");
const tabPanel = document.createElement("tab-panel");

const lorem = `\
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Rhoncus est pellentesque elit ullamcorper dignissim cras tincidunt lobortis feugiat. Fermentum leo vel orci porta non pulvinar neque laoreet suspendisse. Tempor commodo ullamcorper a lacus vestibulum sed arcu non odio. Pellentesque pulvinar pellentesque habitant morbi tristique senectus et. Odio ut enim blandit volutpat. Quisque non tellus orci ac auctor. Mauris commodo quis imperdiet massa tincidunt nunc pulvinar sapien. Elementum eu facilisis sed odio morbi quis commodo. Nulla malesuada pellentesque elit eget gravida cum sociis natoque penatibus. Ante metus dictum at tempor commodo ullamcorper a lacus vestibulum.

Eu mi bibendum neque egestas congue quisque. Morbi tristique senectus et netus et malesuada fames ac. Facilisis magna etiam tempor orci eu lobortis. Blandit turpis cursus in hac habitasse platea. Aliquet sagittis id consectetur purus ut. Sit amet consectetur adipiscing elit pellentesque. Ornare arcu odio ut sem. Vestibulum lorem sed risus ultricies tristique nulla aliquet enim. Iaculis at erat pellentesque adipiscing commodo elit. Dolor sed viverra ipsum nunc aliquet. Interdum varius sit amet mattis vulputate enim. Morbi quis commodo odio aenean sed adipiscing. Placerat vestibulum lectus mauris ultrices eros. Habitant morbi tristique senectus et netus et malesuada. Semper eget duis at tellus at urna condimentum.

Augue eget arcu dictum varius. Ultricies leo integer malesuada nunc vel risus commodo viverra maecenas. Viverra ipsum nunc aliquet bibendum enim facilisis gravida neque convallis. A diam maecenas sed enim ut sem. Risus sed vulputate odio ut enim. A erat nam at lectus urna duis. Arcu non odio euismod lacinia at quis risus sed vulputate. Facilisi nullam vehicula ipsum a arcu cursus vitae congue mauris. Arcu non sodales neque sodales ut. Porta nibh venenatis cras sed felis eget. Scelerisque felis imperdiet proin fermentum leo vel orci porta. At erat pellentesque adipiscing commodo elit at. Amet purus gravida quis blandit. Duis ultricies lacus sed turpis tincidunt id aliquet risus feugiat.

Ornare arcu dui vivamus arcu felis bibendum ut tristique et. Ornare arcu odio ut sem nulla pharetra diam sit amet. Accumsan in nisl nisi scelerisque eu ultrices vitae. Condimentum vitae sapien pellentesque habitant morbi tristique senectus. Lobortis scelerisque fermentum dui faucibus in ornare quam viverra. Orci nulla pellentesque dignissim enim. Senectus et netus et malesuada fames ac turpis egestas. Eget nullam non nisi est sit amet facilisis magna etiam. Pulvinar sapien et ligula ullamcorper malesuada proin. Commodo quis imperdiet massa tincidunt nunc pulvinar.

In dictum non consectetur a erat. Et ultrices neque ornare aenean euismod elementum nisi quis. Pellentesque eu tincidunt tortor aliquam. Et malesuada fames ac turpis egestas sed tempus urna. Condimentum vitae sapien pellentesque habitant morbi tristique. Dolor purus non enim praesent elementum facilisis leo vel fringilla. Massa ultricies mi quis hendrerit dolor. Praesent tristique magna sit amet purus gravida quis. Fringilla urna porttitor rhoncus dolor purus non enim praesent elementum. Fringilla ut morbi tincidunt augue interdum velit euismod in. Volutpat est velit egestas dui id. Aliquam id diam maecenas ultricies mi eget mauris. Purus in massa tempor nec feugiat nisl pretium fusce. Volutpat consequat mauris nunc congue nisi vitae suscipit. Elit ut aliquam purus sit amet luctus venenatis lectus magna. Metus dictum at tempor commodo ullamcorper a lacus. Quam pellentesque nec nam aliquam sem et.

Arcu vitae elementum curabitur vitae nunc. Eu facilisis sed odio morbi quis commodo odio aenean. Diam maecenas ultricies mi eget mauris pharetra et. Sagittis purus sit amet volutpat consequat mauris nunc. Habitant morbi tristique senectus et netus et malesuada fames. Massa eget egestas purus viverra accumsan in nisl nisi scelerisque. At urna condimentum mattis pellentesque id nibh tortor id. Morbi tristique senectus et netus et malesuada fames ac. Amet facilisis magna etiam tempor orci eu. Lorem ipsum dolor sit amet consectetur adipiscing elit ut aliquam. In vitae turpis massa sed elementum. Sed velit dignissim sodales ut eu sem. Egestas purus viverra accumsan in nisl nisi. Eget nunc lobortis mattis aliquam faucibus purus in. Purus viverra accumsan in nisl nisi scelerisque eu ultrices vitae. Mauris commodo quis imperdiet massa tincidunt.

Suspendisse interdum consectetur libero id faucibus. Consequat mauris nunc congue nisi. Elit sed vulputate mi sit amet. Sit amet venenatis urna cursus eget nunc. Massa sapien faucibus et molestie ac. Bibendum ut tristique et egestas quis ipsum suspendisse ultrices gravida. Neque convallis a cras semper. Amet luctus venenatis lectus magna fringilla urna porttitor. Sapien eget mi proin sed libero enim sed faucibus turpis. Tristique senectus et netus et malesuada fames ac turpis egestas. Phasellus vestibulum lorem sed risus ultricies tristique nulla aliquet. At in tellus integer feugiat scelerisque varius morbi enim. In metus vulputate eu scelerisque.

Dolor magna eget est lorem ipsum dolor sit amet consectetur. Tincidunt augue interdum velit euismod. Feugiat scelerisque varius morbi enim nunc faucibus. Sapien faucibus et molestie ac feugiat sed lectus. Ac orci phasellus egestas tellus rutrum. Dignissim cras tincidunt lobortis feugiat vivamus at augue eget arcu. Sagittis orci a scelerisque purus semper eget duis. Viverra justo nec ultrices dui. Cursus turpis massa tincidunt dui ut ornare lectus sit amet. Et netus et malesuada fames ac turpis. A lacus vestibulum sed arcu non. A erat nam at lectus urna duis convallis convallis.
`;

const tabs = [1, 2, 3].map((i) => {
  const tab = tabTemplate.cloneNode(true);
  tab.setAttribute("tab-name", `Tab ${i}`);
  const content = document.createElement("div");
  content.innerHTML = `<p>Tab ${i} content</p><p>${lorem}</p>`;
  tab.render(content);
  return tab;
});

/*const video = document.createElement("iframe");
video.src =
  "https://www.youtube-nocookie.com/embed/i6eKQ5NilOg?si=MPpuSPpbQibk3yI8";
video.width = "560";
video.height = "315";
video.title = "YouTube video player";
video.frameBorder = "0";
video.setAttribute(
  "allow",
  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
);
video.referrerPolicy = "strict-origin-when-cross-origin";
video.allowFullscreen = true;
tabs[2].querySelector("::part(tab-content)").appendChild(video);
//tabs[2].appendChild(video);*/

tabs.forEach((tab) => {
  tabPanel.appendTab(tab);
});

document.querySelector("#app").appendChild(tabPanel);
