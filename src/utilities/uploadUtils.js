import { Button } from "antd";
import React from "react";
import requests from "./api";
import endpoints from "../constants/endpoints";
// import { DndContext, PointerSensor, useSensor } from '@dnd-kit/core';
// import {
//   arrayMove,
//   SortableContext,
//   useSortable,
//   verticalListSortingStrategy,
// } from '@dnd-kit/sortable';
// import { CSS } from '@dnd-kit/utilities';
// import SortableUpload from "./SortableUpload";


let UploadUtils = {};

const upload = function ({
  data,
  file,
  filename,
  onError,
  onProgress,
  onSuccess,
}) {
  const formData = new FormData();
  if (data) {

    Object.keys(data).forEach((key) => {
      formData.append(key, data[key]);

    });
  }
  formData.append("attachment", file);
  const api = requests();
  api
    .post(
      endpoints.attachment,
      formData,
      true,
      {},
      {
        onUploadProgress: ({ total, loaded }) => {
          onProgress(
            { percent: Math.round((loaded / total) * 100).toFixed(2) },
            file
          );
        },
      }
    )
    .then((response) => {
      onSuccess(response.data, file);
      console.log("data", file, response.data);
    })
    .catch((error) => {
      onError(error);
    });
};

class DraggerContent extends React.Component {
  render() {
    return (
      <div style={{ padding: 30 }}>
        <div>
          <i className='ri-upload-cloud-2-fill f-s-24 text-muted'></i>
        </div>
        <div>
          <div>
            <strong className='text-primary'>Upload an Image</strong>
          </div>
          <div className='text-muted'>or drag and drop JPEG or PNG</div>
        </div>
      </div>
    );
  }
}

UploadUtils.Content = DraggerContent;

UploadUtils.props = {
  action: "",
  listType: "picture-card",
  showUploadList: { showPreviewIcon: false },
  customRequest: upload,
  accept: "image/jpeg, image/png, image/webp",
  maxCount: 1,
};

UploadUtils.multipleProps = {
  action: "",
  listType: "picture-card",
  showUploadList: { showPreviewIcon: false },
  customRequest: upload,
  accept: "image/jpeg, image/png, image/webp",
  multiple: true,
};
UploadUtils.multiplePropsThree = {
  action: "",
  listType: "picture-card",
  showUploadList: { showPreviewIcon: false },
  customRequest: upload,
  accept: "image/jpeg, image/png, image/webp",
  maxCount: 3,
  multiple: true,
};

UploadUtils.formItemProps = {
  valuePropName: "fileList",


  getValueFromEvent: (e) => {
    // console.log("e",e.fileList);

    return Array.isArray(e) ? e : e && e.fileList;
  },
};

UploadUtils.buttonTypeProps = {
  action: "",
  customRequest: upload,
  accept: "image/jpeg, image/png, image/webp",
  maxCount: 1,
  showUploadList: false,
};

UploadUtils.buttonListTypeProps = {
  action: "",
  listType:"picture",
  customRequest: upload,
  accept: "image/jpeg, image/png, image/webp",
  maxCount: 1,
  showUploadList: true
};

UploadUtils.buttonPreviewProps = {
  action: "",
  listType: "picture-card",
  showUploadList: { showPreviewIcon: true },
  customRequest: upload,
  accept: "image/jpeg, image/png, image/webp",
  maxCount: 1,
  // showUploadList: true
};

UploadUtils.buttonPreviewMultipleProps = {
  action: "",
  listType: "picture-card",
  showUploadList: { showPreviewIcon: true },
  customRequest: upload,
  accept: "image/jpeg, image/png, image/webp",
  multiple: true,
  // showUploadList: true
};

UploadUtils.CardContent = function ({ padding = 30 }) {
  return (
    <>
      <div style={{ padding: padding }}>
        <div>
          <i className='ri-upload-cloud-2-fill f-s-24 text-muted'></i>
        </div>
        <div>
          <strong className='text-primary'>Upload</strong>
        </div>
      </div>
    </>
  );
};

UploadUtils.buttonContent = class extends React.Component {
  render() {
    return (
      <Button className='d-flex align-items-center text-muted'>
        <i className='ri-upload-line'></i>
        <span>Upload</span>
      </Button>
    );
  }
};
// UploadUtils.SortableUpload = SortableUpload;

UploadUtils.processUploadImage = (x, is_multiple = false) => {
  if (is_multiple === true) {
    if (Array.isArray(x)) {
      return x.map((y) => y?.response?.[0] ?? y);
    } else {
      return [];
    }
  }
  if (
    ![null, undefined, ""].includes(x?.[0]?.response)
    // ![null, undefined, ""].includes(x.response)
  ) {
    return x[0].response;
  } else {
    return x;
  }
};

export default UploadUtils;
