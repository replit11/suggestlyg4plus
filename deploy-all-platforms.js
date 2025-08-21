#!/usr/bin/env node
import { execSync } from &#39;child_process&#39;;
import fs from &#39;fs&#39;;
import path from &#39;path&#39;;

// Check if we&#39;re in the right directory
if (!fs.existsSync(&#39;package.json&#39;)) {
  process.exit(1);
}

&#39;);
&#39;);
&#39;);
&#39;);
// Check git status
if (fs.existsSync(&#39;.git&#39;)) {
  try {
    const status = execSync(&#39;git status --porcelain&#39;, { encoding: &#39;utf8&#39; });
    if (status.trim()) {
      } else {
      }
  } catch (error) {
    }
}

&#39;);
&#39;);
&#39;);
\n&#39;);

&#39;);
&#39;);
