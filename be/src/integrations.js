export async function loadIntegrations() {
  const [convex, betterAuth, langchain, langgraph] = await Promise.all([
    import("convex"),
    import("better-auth"),
    import("langchain"),
    import("@langchain/langgraph"),
  ]);

  return {
    convex,
    betterAuth,
    langchain,
    langgraph,
  };
}
