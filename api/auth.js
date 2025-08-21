// Basic Authentication Middleware for SuggestlyG4Plus
export default function handler($2) {
  // Get authorization header
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    res.setHeader(&#39;WWW-Authenticate&#39;, &#39;Basic realm=&quot;SuggestlyG4Plus Secure Area&quot;&#39;);
    return res.status(401).json({ error: &#39;Authentication required&#39; });
  }

  // Parse basic auth credentials
  const credentials = Buffer.from(authHeader.split(&#39; &#39;)[1], &#39;base64&#39;).toString();
  const [username, password] = credentials.split(&#39;:&#39;);

  // Check credentials (replace with your desired credentials)
  const validUsername = process.env.BASIC_AUTH_USERNAME || &#39;admin&#39;;
  const validPassword = process.env.BASIC_AUTH_PASSWORD || &#39;suggestly2024&#39;;

  if (username === validUsername && password === validPassword) {
    // Authentication successful
    res.status(200).json({
      authenticated: true,
      message: &#39;Welcome to SuggestlyG4Plus&#39;,
    });
  } else {
    // Authentication failed
    res.setHeader(&#39;WWW-Authenticate&#39;, &#39;Basic realm=&quot;SuggestlyG4Plus Secure Area&quot;&#39;);
    res.status(401).json({ error: &#39;Invalid credentials&#39; });
  }
}
