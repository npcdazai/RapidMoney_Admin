import requests from "../utilities/api";
import endpoints from "../constants/endpoints";
import "react-quill-new/dist/quill.snow.css";
import ReactDOMServer from "react-dom/server";
import { PiVideoFill, PiCodeBold } from "react-icons/pi";
import Quill from "quill";

const videoIcon = ReactDOMServer.renderToStaticMarkup(
  <PiVideoFill size={22} />
);

const embedCodeIcon = ReactDOMServer.renderToStaticMarkup(
  <PiCodeBold size={20} />
);

// Register custom icons
Quill.import("ui/icons")["iframe"] = videoIcon;
Quill.import("ui/icons")["embedCode"] = embedCodeIcon;

// Register custom EmbedCodeBlot to hold raw scripts, iframes, and widget embeds
const BlockEmbed = Quill.import("blots/block/embed");

class EmbedCodeBlot extends BlockEmbed {
  static create(value) {
    const node = super.create();
    node.setAttribute("contenteditable", "false");
    node.setAttribute("data-embed-code", encodeURIComponent(value));
    node.setAttribute("data-custom-embed", "true");

    const preview = String(value).replace(/</g, "&lt;").replace(/>/g, "&gt;");
    node.innerHTML = `
      <div style="padding: 10px 14px; background: #f0f7ff; border: 1px dashed #1890ff; border-radius: 6px; margin: 8px 0; font-family: monospace; font-size: 12px; color: #003a8c; user-select: none; cursor: pointer;" title="Click to edit embed code">
        <div style="font-weight: bold; margin-bottom: 4px; display: flex; align-items: center; justify-content: space-between;">
          <span>&lt;/&gt; Embedded Script / Code</span>
          <span style="font-size: 11px; font-weight: normal; color: #1890ff;">Click to edit</span>
        </div>
        <div style="color: #595959; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; background: #ffffff; padding: 4px 8px; border-radius: 4px; border: 1px solid #d9d9d9;">
          ${preview}
        </div>
      </div>
    `;

    // Click to edit or delete embed code
    node.addEventListener("click", (e) => {
      e.stopPropagation();
      const current = decodeURIComponent(node.getAttribute("data-embed-code") || "");
      const updated = prompt("Edit embed code / script (leave blank to delete):", current);
      if (updated !== null) {
        if (!updated.trim()) {
          node.remove();
        } else {
          node.setAttribute("data-embed-code", encodeURIComponent(updated.trim()));
          const previewDiv = node.querySelector("div > div:last-child");
          if (previewDiv) {
            previewDiv.textContent = updated.trim();
          }
        }
      }
    });

    return node;
  }

  static value(node) {
    const raw = node.getAttribute("data-embed-code");
    return raw ? decodeURIComponent(raw) : node.innerHTML;
  }
}

EmbedCodeBlot.blotName = "embedCode";
EmbedCodeBlot.tagName = "div";
EmbedCodeBlot.className = "blog-embed-wrapper";

Quill.register(EmbedCodeBlot, true);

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

const handleEmbedCodeInsert = function () {
  const editor = this.quill;
  const range = editor.getSelection(true) || { index: editor.getLength() };

  const code = prompt(
    "Paste your embed code or script (<script>, <iframe>, or widget snippet):"
  );
  if (!code || !code.trim()) {
    return;
  }

  const trimmed = code.trim();
  editor.insertEmbed(range.index, "embedCode", trimmed);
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
      [
        "link",
        "image",
        { iframe: "Embed Iframe" },
        { embedCode: "Embed Script / Code" },
      ],
      ["code-block"],
      ["clean"],
    ],
    handlers: {
      image: handleImageUpload,
      iframe: handleIframeInsert,
      embedCode: handleEmbedCodeInsert,
    },
  },
};

export default reactQuillModules;
