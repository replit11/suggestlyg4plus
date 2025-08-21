import React, { useRef, useEffect, useState } from &#39;react&#39;;

const SuggestlyDemoVideo = ($2) => {
  const canvasRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration] = useState(30); // 30 seconds

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext(&#39;2d&#39;);
    if (!ctx) return;

    // Set canvas size
    canvas.width = 1280;
    canvas.height = 720;

    let startTime = Date.now();
    let animationId;

    // Demo content and animations
    const demoContent = [
      {
        time: 0,
        duration: 3,
        type: &#39;intro&#39;,
        title: &#39;SUGGESTLY ELITE&#39;,
        subtitle: &#39;Quantum AI Platform&#39;,
        color: &#39;#ffd700&#39;,
      },
      {
        time: 3,
        duration: 4,
        type: &#39;feature&#39;,
        title: &#39;AI-Powered Content Generation&#39;,
        description: &#39;Advanced neural networks create compelling content&#39;,
        icon: &#39;🧠&#39;,
        color: &#39;#3b82f6&#39;,
      },
      {
        time: 7,
        duration: 4,
        type: &#39;feature&#39;,
        title: &#39;Quantum Computing Integration&#39;,
        description: &#39;Exponential processing power for complex tasks&#39;,
        icon: &#39;⚛️&#39;,
        color: &#39;#10b981&#39;,
      },
      {
        time: 11,
        duration: 4,
        type: &#39;feature&#39;,
        title: &#39;Automated Workflow Management&#39;,
        description: &#39;Streamline operations with intelligent automation&#39;,
        icon: &#39;🤖&#39;,
        color: &#39;#f59e0b&#39;,
      },
      {
        time: 15,
        duration: 4,
        type: &#39;feature&#39;,
        title: &#39;Real-time Analytics Dashboard&#39;,
        description: &#39;Monitor performance with live insights&#39;,
        icon: &#39;📊&#39;,
        color: &#39;#8b5cf6&#39;,
      },
      {
        time: 19,
        duration: 4,
        type: &#39;feature&#39;,
        title: &#39;Enterprise Security&#39;,
        description: &#39;Bank-grade security for Fortune 500 companies&#39;,
        icon: &#39;🔒&#39;,
        color: &#39;#ef4444&#39;,
      },
      {
        time: 23,
        duration: 4,
        type: &#39;feature&#39;,
        title: &#39;Advanced Payment Processing&#39;,
        description: &#39;Seamless transactions with multiple payment methods&#39;,
        icon: &#39;💳&#39;,
        color: &#39;#06b6d4&#39;,
      },
      {
        time: 27,
        duration: 3,
        type: &#39;outro&#39;,
        title: &#39;Ready to Transform Your Business?&#39;,
        subtitle: &#39;Join the Elite&#39;,
        color: &#39;#ffd700&#39;,
      },
    ];

    // Animation functions
    const easeInOut = (t) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t);

    const drawBackground = (time) => {
      // Animated gradient background
      try {
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        if (gradient && typeof gradient.addColorStop === &#39;function&#39;) {
          const hue = (time * 0.1) % 360;
          gradient.addColorStop(0, `hsl(${hue}, 70%, 5%)`);
          gradient.addColorStop(0.5, `hsl(${hue + 30}, 60%, 8%)`);
          gradient.addColorStop(1, `hsl(${hue + 60}, 70%, 5%)`);
          ctx.fillStyle = gradient;
        } else {
          // Fallback to solid color if gradient creation fails
          ctx.fillStyle = &#39;#0a0a0a&#39;;
        }
      } catch (error) {
        ctx.fillStyle = &#39;#0a0a0a&#39;;
      }
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Animated particles
      for (let i = 0; i < 50; i++) {
        const x = ((time * 50 + i * 100) % (canvas.width + 100)) - 50;
        const y = ((time * 30 + i * 70) % (canvas.height + 100)) - 50;
        const size = Math.sin(time + i) * 2 + 3;
        const opacity = Math.sin(time * 0.5 + i) * 0.3 + 0.1;

        ctx.fillStyle = `rgba(255, 215, 0, ${opacity})`;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawIntro = (content, progress) => {
      try {
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;

        // Main title
        ctx.font = &#39;bold 72px Arial, sans-serif&#39;;
        ctx.fillStyle = content.color;
        ctx.textAlign = &#39;center&#39;;
        ctx.globalAlpha = easeInOut(progress);
        ctx.fillText(content.title, centerX, centerY - 50);

        // Subtitle
        ctx.font = &#39;36px Arial, sans-serif&#39;;
        ctx.fillStyle = &#39;#ffffff&#39;;
        ctx.globalAlpha = easeInOut(Math.max(0, (progress - 0.3) / 0.7));
        ctx.fillText(content.subtitle, centerX, centerY + 50);

        // Animated border
        ctx.strokeStyle = content.color;
        ctx.lineWidth = 4;
        ctx.globalAlpha = 0.8;
        ctx.beginPath();
        ctx.rect(100, 100, canvas.width - 200, canvas.height - 200);
        ctx.stroke();

        ctx.globalAlpha = 1;
      } catch (error) {
        }
    };

    const drawFeature = (content, progress) => {
      try {
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;

        // Background card
        const cardWidth ={60} 0;
        const cardHeight = 300;
        const cardX = centerX - cardWidth / 2;
        const cardY = centerY - cardHeight / 2;

        ctx.fillStyle = &#39;rgba(0, 0, 0, 0.8)&#39;;
        ctx.strokeStyle = content.color;
        ctx.lineWidth = 2;
        ctx.globalAlpha = easeInOut(progress);
        ctx.fillRect(cardX, cardY, cardWidth, cardHeight);
        ctx.strokeRect(cardX, cardY, cardWidth, cardHeight);

        // Icon
        ctx.font = &#39;64px Arial, sans-serif&#39;;
        ctx.fillStyle = content.color;
        ctx.textAlign = &#39;center&#39;;
        ctx.globalAlpha = easeInOut(Math.max(0, (progress - 0.2) / 0.8));
        ctx.fillText(content.icon, centerX, centerY - 80);

        // Title
        ctx.font = &#39;bold 32px Arial, sans-serif&#39;;
        ctx.fillStyle = &#39;#ffffff&#39;;
        ctx.globalAlpha = easeInOut(Math.max(0, (progress - 0.4) / 0.6));
        ctx.fillText(content.title, centerX, centerY);

        // Description
        ctx.font = &#39;18px Arial, sans-serif&#39;;
        ctx.fillStyle = &#39;#a0a0a0&#39;;
        ctx.globalAlpha = easeInOut(Math.max(0, (progress - 0.6) / 0.4));
        ctx.fillText(content.description, centerX, centerY + 40);

        // Progress bar
        const barWidth = 400;
        const barHeight = 6;
        const barX = centerX - barWidth / 2;
        const barY = centerY + 80;

        ctx.fillStyle = &#39;rgba(255, 255, 255, 0.2)&#39;;
        ctx.fillRect(barX, barY, barWidth, barHeight);

        ctx.fillStyle = content.color;
        ctx.fillRect(barX, barY, barWidth * progress, barHeight);

        ctx.globalAlpha = 1;
      } catch (error) {
        }
    };

    const drawOutro = (content, progress) => {
      try {
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;

        // Main title
        ctx.font = &#39;bold 48px Arial, sans-serif&#39;;
        ctx.fillStyle = content.color;
        ctx.textAlign = &#39;center&#39;;
        ctx.globalAlpha = easeInOut(progress);
        ctx.fillText(content.title, centerX, centerY - 30);

        // Subtitle
        ctx.font = &#39;24px Arial, sans-serif&#39;;
        ctx.fillStyle = &#39;#ffffff&#39;;
        ctx.globalAlpha = easeInOut(Math.max(0, (progress - 0.3) / 0.7));
        ctx.fillText(content.subtitle, centerX, centerY + 30);

        // Call to action button
        const buttonWidth = 200;
        const buttonHeight = 50;
        const buttonX = centerX - buttonWidth / 2;
        const buttonY = centerY + 60;

        ctx.fillStyle = content.color;
        ctx.globalAlpha = easeInOut(Math.max(0, (progress - 0.5) / 0.5));
        ctx.fillRect(buttonX, buttonY, buttonWidth, buttonHeight);

        ctx.fillStyle = &#39;#000000&#39;;
        ctx.font = &#39;bold 16px Arial, sans-serif&#39;;
        ctx.fillText(&#39;Get Started Now&#39;, centerX, buttonY + 32);

        ctx.globalAlpha = 1;
      } catch (error) {
        }
    };

    const animate = () => {
      try {
        const elapsed = (Date.now() - startTime) / 1000;
        const currentTime = Math.min(elapsed, duration);

        setCurrentTime(currentTime);

        // Find current content
        const currentContent = demoContent.find(
          (content) => currentTime >= content.time && currentTime < content.time + content.duration
        );

        if (currentContent) {
          const segmentProgress = (currentTime - currentContent.time) / currentContent.duration;

          // Draw background
          drawBackground(currentTime);

          // Draw content based on type
          switch (currentContent.type) {
            case &#39;intro&#39;:
              drawIntro(currentContent, segmentProgress);
              break;
            case &#39;feature&#39;:
              drawFeature(currentContent, segmentProgress);
              break;
            case &#39;outro&#39;:
              drawOutro(currentContent, segmentProgress);
              break;
            default:
              // No specific drawing for this type, just draw background
              drawBackground(currentTime);
              break;
          }
        }

        if (currentTime < duration && isPlaying) {
          animationId = requestAnimationFrame(animate);
        } else if (currentTime >= duration) {
          setIsPlaying(false);
          if (onVideoReady) onVideoReady();
        }
      } catch (error) {
        // Stop animation on error
        setIsPlaying(false);
      }
    };

    if (autoPlay && isPlaying) {
      animate();
    }

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [isPlaying, autoPlay, duration, onVideoReady]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const restart = () => {
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, &#39;0&#39;)}`;
  };

  return (
    <div className=&quot;suggestly-demo-video&quot;>
      <canvas
        ref={canvasRef}
        style={{
          width: &#39;100%&#39;,
          height: &#39;auto&#39;,
          maxWidth: &#39;1280px&#39;,
          border: &#39;2px solid #ffd700&#39;,
          borderRadius: &#39;8px&#39;,
          backgroundColor: &#39;#000&#39;,
        }}
      />

      <div
        className=&quot;video-controls&quot;
        style={{
          display: &#39;flex&#39;,
          justifyContent: &#39;center&#39;,
          alignItems: &#39;center&#39;,
          gap: &#39;1rem&#39;,
          marginTop: &#39;1rem&#39;,
          padding: &#39;1rem&#39;,
        }}
      >
        <button
          onClick={togglePlay}
          style={{
            background: &#39;#ffd700&#39;,
            color: &#39;#000&#39;,
            border: &#39;none&#39;,
            padding: &#39;0.5rem 1rem&#39;,
            borderRadius: &#39;4px&#39;,
            cursor: &#39;pointer&#39;,
            fontWeight: &#39;bold&#39;,
          }}
        >
          {isPlaying ? &#39;⏸️ Pause&#39; : &#39;▶️ Play&#39;}
        </button>

        <button
          onClick={restart}
          style={{
            background: &#39;#333&#39;,
            color: &#39;#fff&#39;,
            border: &#39;none&#39;,
            padding: &#39;0.5rem 1rem&#39;,
            borderRadius: &#39;4px&#39;,
            cursor: &#39;pointer&#39;,
          }}
        >
          🔄 Restart
        </button>

        <span style={{ color: &#39;#fff&#39;, fontFamily: &#39;monospace&#39; }}>
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>
      </div>

      <div
        className=&quot;video-info&quot;
        style={{
          textAlign: &#39;center&#39;,
          marginTop: &#39;1rem&#39;,
          color: &#39;#a0a0a0&#39;,
          fontSize: &#39;0.9rem&#39;,
        }}
      >
        <p>🎬 Custom Suggestly Elite Demo Video</p>
        <p>Showcasing AI, Quantum Computing, Automation & Analytics</p>
      </div>
    </div>
  );
};

export default SuggestlyDemoVideo;
