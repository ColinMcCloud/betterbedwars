export default async (request) => {
  const userAgent = request.headers.get("user-agent") || "";

  if (userAgent.includes("Twitterbot")) {
    return new URL("/OGXbanner.png", request.url);
  }
};

export const config = {
  path: "/OGbanner.png",
};
