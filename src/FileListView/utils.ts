// import { utils } from "xlsx";

export const fileSizeFormate = (size: number) => {
  if (isNaN(size)) {
    return null;
  }
  if (size < 1024) {
    return `${size}B`;
  } else if (size > 1024 && size < 1024 * 1024) {
    return `${(size / 1024).toFixed(2)}k`;
  } else {
    return `${(size / (1024 * 1024)).toFixed(2)}M`;
  }
};

export function getFileNameFromUrl(url: string): string {
  try {
    const pathname = new URL(url).pathname;
    const fileName = pathname.substring(pathname.lastIndexOf("/") + 1);
    return fileName;
  } catch {
    // 如果不是合法URL，直接用最后的/分割
    const parts = url.split("/");
    return parts[parts.length - 1].split("?")[0];
  }
}

export const getFileType = (item) => {
  const fileName = item?.name || getFileNameFromUrl(item?.url);
  let type = "unknown";
  const str = fileName?.toLocaleLowerCase?.().split(".").at(-1);
  if (/(jpg|webp|bmp|gif|ico|pcx|jpeg|tif|png|raw|tga|svg)$/.test(str)) {
    type = "image";
  } else if (/(doc|docx)$/.test(str)) {
    type = "word";
  } else if (/(zip|rar)$/.test(str)) {
    type = "zip";
  } else if (/(pdf)$/.test(str)) {
    type = "pdf";
  } else if (/(ppt|pptx|pptm)$/.test(str)) {
    type = "ppt";
  } else if (/(xls|xlsx)$/.test(str)) {
    type = "excel";
  } else if (/(txt)$/.test(str)) {
    type = "txt";
  } else if (/(mp3|wav)$/.test(str)) {
    type = "audio";
  } else if (/(mp4|rmvb|flv|mpeg|avi|mov|webm)$/.test(str)) {
    type = "video";
  }
  return type;
};

export const fileMap = {
  image: {
    icon: "icon-tupian",
  },
  word: {
    icon: "icon-Word",
  },
  pdf: {
    icon: "icon-Pdf",
  },
  zip: {
    icon: "icon-yasuobao",
  },
  txt: {
    icon: "icon-txt",
  },
  excel: {
    icon: "icon-Excel",
  },
  audio: {
    icon: "icon-music",
  },
  video: {
    icon: "icon-shipin",
  },
  ppt: {
    icon: "icon-PPT",
  },
  unknown: {
    icon: "icon-file-unknown-fill",
  },
};

export function getFileIcon(item) {
  return fileMap[getFileType(item)].icon;
}
