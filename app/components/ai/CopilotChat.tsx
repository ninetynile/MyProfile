import React from "react";

const CopilotChat: React.FC = () => {
  return (
    <iframe
      src="https://copilotstudio.microsoft.com/environments/8ae0558f-3168-eab5-b11c-a9d3b3286a88/bots/ps_customerbenefitsassistantsh_tA6hQE/canvas?__version__=2&enableFileAttachment=false&cliAgent=true"
      title="Customer Benefits Assistant"
      style={{
        width: "100%",
        height: "800px",
        border: "none",
      }}
    />
  );
};

export default CopilotChat;