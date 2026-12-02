import { createContext, useContext } from "react";

// Lets any part of the page open the Ask panel, optionally with a question:
//   const openAsk = useAsk(); openAsk("Which hackathons has he won?")
export const AskContext = createContext(() => {});
export const useAsk = () => useContext(AskContext);
