/**
 * FileUploadPreview.jsx
 *
 * Thumbnail(s) of the files chosen in the surrounding (FileUpload.Root).
 * It must be rendered inside a FileUpload.Root (it reads the chosen files from the upload context).
 * Used by the profile picture field and the image content editor.
 *
 * Props:
 *  - deletable : show a small X button on each thumbnail (default: true).
 *                Pass false when the upload has another remove button.
 */
import { FileUpload, Float, useFileUploadContext } from "@chakra-ui/react";
import { LuX } from "react-icons/lu";

const FileUploadPreview = ({ deletable = true }) => {
  const fileUpload = useFileUploadContext();
  const files = fileUpload.acceptedFiles;

  if (files.length === 0) return null;

  return (
    <FileUpload.ItemGroup>
      {files.map((file) => (
        <FileUpload.Item p="2" border={"none"} file={file} key={file.name}>
          <FileUpload.ItemPreviewImage w="auto" boxSize={"28"} />
          {deletable && (
            <Float placement="top-end">
              <FileUpload.ItemDeleteTrigger
                boxSize="6"
                // layerStyle="fill.solid"
              >
                <LuX />
              </FileUpload.ItemDeleteTrigger>
            </Float>
          )}
        </FileUpload.Item>
      ))}
    </FileUpload.ItemGroup>
  );
};

export default FileUploadPreview;
