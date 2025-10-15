export default function FileItem(props: any) {
  const { style, info = {} } = props;
  const { url, type } = info;
  const className = `preview-${type}`;

  if (type === "video") {
    return (
      <video muted controls src={url} className={className} style={style} />
    );
  }

  // pdf、txt、other
  return (
    <object
      className={className}
      width={window.innerWidth}
      height={window.innerHeight}
      style={style}
      data={url}
      key={url}
    >
      <embed
        key={url}
        className={className}
        width={window.innerWidth}
        height={window.innerHeight}
        src={url}
      />
    </object>
  );
}
