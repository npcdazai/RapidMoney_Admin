import requests from "../utilities/api";
import endpoints from "../constants/endpoints";
import "react-quill-new/dist/quill.snow.css";
import ReactDOMServer from "react-dom/server";
import { PiVideoFill } from "react-icons/pi";
// import { FaCheck } from 'react-icons/fa6';
import Quill from "quill";

// const Quill = require("quill");

const videoIcon = ReactDOMServer.renderToStaticMarkup(
  <PiVideoFill size={22} />
);

// const customBulletSVG = ReactDOMServer.renderToStaticMarkup(<FaCheck size={18} />);
// icons["list"]["bullet"] = customBulletSVG;

Quill.import("ui/icons")["iframe"] = videoIcon;

const handleImageUpload = function () {
  const input = document.createElement("input");
  input.setAttribute("type", "file");
  input.setAttribute("accept", "image/*");
  input.click();

  input.onchange = async function () {
    const file = input.files[0];
    if (file) {
      const editor = this.quill;
      const range = editor.getSelection(true);

      editor.insertEmbed(range.index, "image", "loading");

      try {
        const response = await uploadImageToApi(file);
        // console.log('response.data.url',response.data?.[0]?.url)

        const imageUrl = response.data?.[0]?.url;
        editor.deleteText(range.index, 7);

        editor.insertEmbed(range.index, "image", imageUrl);
        editor.setSelection(range.index + 1);
      } catch (error) {
        console.error("Image upload failed:", error);

        editor.deleteText(range.index, 7);
      }
    }
  }.bind(this);
};

const uploadImageToApi = async (file) => {
  const formData = new FormData();
  formData.append("attachment", file);

  const api = requests();
  const response = await api.post(
    endpoints.attachment,
    formData,
    true,
    {},
    {
      onUploadProgress: ({ total, loaded }) => {
        const progress = Math.round((loaded / total) * 100);
        console.log(`Upload progress: ${progress}%`);
      },
    }
  );
  return response;
};

const fetchVideoDetails = async (videoId) => {
  const oEmbedURL = `http://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`;

  try {
    const response = await fetch(oEmbedURL);

    if (!response.ok) {
      throw new Error(`Error fetching video details: ${response.status}`);
    }

    const videoDetails = await response.json();
    // console.log(videoDetails);
    return videoDetails;
  } catch (error) {
    console.error("Failed to fetch video details:", error.message);
    return null;
  }
};

const handleIframeInsert = function () {
  const editor = this.quill;
  const range = editor.getSelection(true);

  const iframeUrl = prompt("Enter the URL of the content to embed:");
  if (!iframeUrl) {
    alert("Embedding canceled. No URL provided.");
    return;
  }

  if (!iframeUrl.startsWith("http://") && !iframeUrl.startsWith("https://")) {
    alert("Invalid URL format. Please provide a valid URL.");
    return;
  }

  const videoIdMatch = iframeUrl.match(/\/embed\/([^/?]+)/);
  const videoId = videoIdMatch ? videoIdMatch[1] : null;
  if (!videoId) {
    alert("Invalid YouTube embed URL.");
    return;
  }

  let videoTitle = "YouTube Video";
  fetchVideoDetails(videoId).then((details) => {
    if (details) {
      videoTitle = details.title || "YouTube Video";
    }
  });

  const iframeWidth = prompt(
    "Enter the width of the iframe (default: 100%):",
    "100%"
  );
  if (!iframeWidth) {
    alert("Embedding canceled. No width provided.");
    return;
  }

  const iframeHeight = prompt(
    "Enter the height of the iframe (default: 400):",
    "400"
  );
  if (!iframeHeight) {
    alert("Embedding canceled. No height provided.");
    return;
  }

  const iframeSrcDoc = `
    <style>
      *{padding:0;margin:0;overflow:hidden}
      html,body{height:100%}
      img,span{position:absolute;width:100%;top:0;bottom:0;margin:auto}
      span{height:1.5em;text-align:center;font:48px/1.5 sans-serif;color:white;text-shadow:0 0 0.5em black}
    </style>
    <a href="${iframeUrl}" >
      <img src="https://img.youtube.com/vi/${videoId}/hqdefault.jpg" alt="${videoTitle}">
      <span>▶</span>
    </a>
  `.replace(/'/g, `&#39;`);

  const iframeEmbed = `
    <iframe
      src="${iframeUrl}" 
      frameborder="0"
      allowfullscreen
      width="${iframeWidth}" height="${iframeHeight}" 
      srcdoc='${iframeSrcDoc}'
      title="${videoTitle}"
    ></iframe>
  `;

  editor.clipboard.dangerouslyPasteHTML(range.index, iframeEmbed);
  editor.setSelection(range.index + 1);
};


const reactQuillModules = {
  toolbar: {
    container: [
      [{ header: [2, 3, 4, 5, 6, false] }],
      ["bold", "italic", "underline", "strike", "blockquote"],
      [{ list: "ordered" }, { list: "bullet" }],
      [{ color: [] }, { background: [] }],
      // [{ align: [] }],
      ["link", "image", { iframe: "Embed Iframe" }],
      ["code-block"],
      ["clean"],
    ],
    handlers: {
      image: handleImageUpload,
      iframe: handleIframeInsert,
    },
  },
};

export default reactQuillModules;
