export const parseToken = <T>(token: string): T =>
  JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
