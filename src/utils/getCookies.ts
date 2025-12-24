const getCookies = <T>(req, key: string): T | null => {
  try {
    const parsedJSON: T = JSON.parse(req.cookies[key]);

    return parsedJSON;
  } catch (e) {
    return null;
  }
};

export default getCookies;
