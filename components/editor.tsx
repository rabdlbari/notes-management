"use client"; // this registers <Editor> as a Client Component
import "@blocknote/core/fonts/inter.css";
import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import "@blocknote/mantine/style.css";
import { useTheme } from "next-themes";
import { Block } from "@blocknote/core";
import { useNoteEditor } from "./note-context";

type Props = {
  initialContent?: any;
  editable: boolean;
};

export default function Editor(props: Props) {
  const editor = useCreateBlockNote({
    initialContent: props.initialContent,
  });

  const { theme } = useTheme();

  const {
    note: { content },
    setNote,
  } = useNoteEditor();

  return (
    <BlockNoteView
      editor={editor}
      theme={theme == "dark" ? "dark" : "light"}
      editable={props.editable}
      onChange={(e) => {
        setNote((prev) => ({ ...prev, content: e.document }));
      }}
    />
  );
}

// import {
//   BlockNoteEditor,
//   filterSuggestionItems,
//   insertOrUpdateBlock,
// } from "@blocknote/core";
// import "@blocknote/core/fonts/inter.css";
// import { BlockNoteView } from "@blocknote/mantine";
// import "@blocknote/mantine/style.css";
// import {
//   DefaultReactSuggestionItem,
//   getDefaultReactSlashMenuItems,
//   SuggestionMenuController,
//   useCreateBlockNote,
// } from "@blocknote/react";
// import { HiOutlineGlobeAlt } from "react-icons/hi";

// // Custom Slash Menu item to insert a block after the current one.
// const insertHelloWorldItem = (editor: BlockNoteEditor) => ({
//   title: "Insert Current Date",
//   onItemClick: () =>
//     // If the block containing the text caret is empty, `insertOrUpdateBlock`
//     // changes its type to the provided block. Otherwise, it inserts the new
//     // block below and moves the text caret to it. We use this function with
//     // a block containing 'Hello World' in bold.
//     insertOrUpdateBlock(editor, {
//       type: "paragraph",
//       content: [
//         {
//           type: "text",
//           text: new Date().toLocaleDateString(),
//           styles: { bold: false },
//         },
//       ],
//     }),
//   aliases: ["date", "now"],
//   group: "Other",
//   icon: <HiOutlineGlobeAlt size={18} />,
//   subtext: "Used to insert a block with Current Date and Time below.",
// });

// // List containing all default Slash Menu Items, as well as our custom one.
// const getCustomSlashMenuItems = (
//   editor: BlockNoteEditor
// ): DefaultReactSuggestionItem[] => [
//   ...getDefaultReactSlashMenuItems(editor),
//   insertHelloWorldItem(editor),
// ];

// export default function App() {
//   // Creates a new editor instance.
//   const editor = useCreateBlockNote({
//     initialContent: [
//       {
//         type: "paragraph",
//         content: "Welcome to this demo!",
//       },
//       {
//         type: "paragraph",
//         content: "Press the '/' key to open the Slash Menu",
//       },
//       {
//         type: "paragraph",
//         content: "Notice the new 'Insert Hello World' item - try it out!",
//       },
//       {
//         type: "paragraph",
//       },
//     ],
//   });

//   // Renders the editor instance.
//   return (
//     <BlockNoteView editor={editor} slashMenu={false}>
//       <SuggestionMenuController
//         triggerCharacter={"/"}
//         // Replaces the default Slash Menu items with our custom ones.
//         getItems={async (query) =>
//           filterSuggestionItems(getCustomSlashMenuItems(editor), query)
//         }
//       />
//     </BlockNoteView>
//   );
// }
