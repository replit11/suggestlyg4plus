// Command Palette Service for SUGGESTLY ELITE Platform
import aiService from &#39;./AIService.js&#39;;
import liveDataService from &#39;./LiveDataService.js&#39;;

class CommandPaletteService {
  constructor() {
    this.commands = new Map();
    this.shortcuts = new Map();
    this.history = [];
    this.favorites = new Set();

    this.initializeCommands();
    this.initializeShortcuts();
  }

  // Initialize all available commands
  initializeCommands() {
    // Navigation commands
    this.registerCommand(&#39;dashboard&#39;, {
      title: &#39;Go to Dashboard&#39;,
      description: &#39;Navigate to main dashboard&#39;,
      category: &#39;navigation&#39;,
      action: () => this.navigateTo(&#39;/dashboard&#39;),
      shortcut: &#39;Ctrl+1&#39;,
    });

    this.registerCommand(&#39;portfolio&#39;, {
      title: &#39;View Portfolio&#39;,
      description: &#39;Open portfolio management&#39;,
      category: &#39;navigation&#39;,
      action: () => this.navigateTo(&#39;/portfolio&#39;),
      shortcut: &#39;Ctrl+2&#39;,
    });

    this.registerCommand(&#39;analytics&#39;, {
      title: &#39;Analytics Center&#39;,
      description: &#39;Access advanced analytics&#39;,
      category: &#39;navigation&#39;,
      action: () => this.navigateTo(&#39;/analytics&#39;),
      shortcut: &#39;Ctrl+3&#39;,
    });

    this.registerCommand(&#39;settings&#39;, {
      title: &#39;Settings&#39;,
      description: &#39;Open application settings&#39;,
      category: &#39;navigation&#39;,
      action: () => this.navigateTo(&#39;/settings&#39;),
      shortcut: &#39;Ctrl+,&#39;,
    });

    // AI and Analysis commands
    this.registerCommand(&#39;ai_analysis&#39;, {
      title: &#39;AI Analysis&#39;,
      description: &#39;Run comprehensive AI analysis&#39;,
      category: &#39;ai&#39;,
      action: async () => await this.runAIAnalysis(),
      shortcut: &#39;Ctrl+Shift+A&#39;,
    });

    this.registerCommand(&#39;generate_report&#39;, {
      title: &#39;Generate Report&#39;,
      description: &#39;Create detailed portfolio report&#39;,
      category: &#39;ai&#39;,
      action: async () => await this.generateReport(),
      shortcut: &#39;Ctrl+Shift+R&#39;,
    });

    this.registerCommand(&#39;optimize_portfolio&#39;, {
      title: &#39;Optimize Portfolio&#39;,
      description: &#39;AI-powered portfolio optimization&#39;,
      category: &#39;ai&#39;,
      action: async () => await this.optimizePortfolio(),
      shortcut: &#39;Ctrl+Shift+O&#39;,
    });

    this.registerCommand(&#39;risk_assessment&#39;, {
      title: &#39;Risk Assessment&#39;,
      description: &#39;Comprehensive risk analysis&#39;,
      category: &#39;ai&#39;,
      action: async () => await this.assessRisk(),
      shortcut: &#39;Ctrl+Shift+R&#39;,
    });

    // Trading and Portfolio commands
    this.registerCommand(&#39;rebalance_portfolio&#39;, {
      title: &#39;Rebalance Portfolio&#39;,
      description: &#39;Automated portfolio rebalancing&#39;,
      category: &#39;trading&#39;,
      action: async () => await this.rebalancePortfolio(),
      shortcut: &#39;Ctrl+Shift+B&#39;,
    });

    this.registerCommand(&#39;place_trade&#39;, {
      title: &#39;Place Trade&#39;,
      description: &#39;Execute a new trade&#39;,
      category: &#39;trading&#39;,
      action: () => this.openTradeDialog(),
      shortcut: &#39;Ctrl+T&#39;,
    });

    this.registerCommand(&#39;view_orders&#39;, {
      title: &#39;View Orders&#39;,
      description: &#39;Check order status&#39;,
      category: &#39;trading&#39;,
      action: () => this.navigateTo(&#39;/orders&#39;),
      shortcut: &#39;Ctrl+Shift+O&#39;,
    });

    // Data and Monitoring commands
    this.registerCommand(&#39;live_data&#39;, {
      title: &#39;Live Data Feed&#39;,
      description: &#39;View real-time data streams&#39;,
      category: &#39;data&#39;,
      action: () => this.openLiveDataPanel(),
      shortcut: &#39;Ctrl+Shift+L&#39;,
    });

    this.registerCommand(&#39;market_data&#39;, {
      title: &#39;Market Data&#39;,
      description: &#39;Access market information&#39;,
      category: &#39;data&#39;,
      action: () => this.navigateTo(&#39;/market&#39;),
      shortcut: &#39;Ctrl+Shift+M&#39;,
    });

    this.registerCommand(&#39;performance_metrics&#39;, {
      title: &#39;Performance Metrics&#39;,
      description: &#39;View detailed performance data&#39;,
      category: &#39;data&#39;,
      action: () => this.openPerformancePanel(),
      shortcut: &#39;Ctrl+Shift+P&#39;,
    });

    // System and Utility commands
    this.registerCommand(&#39;toggle_theme&#39;, {
      title: &#39;Toggle Theme&#39;,
      description: &#39;Switch between light and dark themes&#39;,
      category: &#39;system&#39;,
      action: () => this.toggleTheme(),
      shortcut: &#39;Ctrl+Shift+T&#39;,
    });

    this.registerCommand(&#39;voice_commands&#39;, {
      title: &#39;Voice Commands&#39;,
      description: &#39;Enable voice navigation&#39;,
      category: &#39;system&#39;,
      action: () => this.toggleVoiceCommands(),
      shortcut: &#39;Ctrl+Shift+V&#39;,
    });

    this.registerCommand(&#39;accessibility_mode&#39;, {
      title: &#39;Accessibility Mode&#39;,
      description: &#39;Toggle accessibility features&#39;,
      category: &#39;system&#39;,
      action: () => this.toggleAccessibilityMode(),
      shortcut: &#39;Ctrl+Shift+A&#39;,
    });

    this.registerCommand(&#39;export_data&#39;, {
      title: &#39;Export Data&#39;,
      description: &#39;Export portfolio data&#39;,
      category: &#39;system&#39;,
      action: () => this.exportData(),
      shortcut: &#39;Ctrl+Shift+E&#39;,
    });

    // Help and Support commands
    this.registerCommand(&#39;help&#39;, {
      title: &#39;Help & Support&#39;,
      description: &#39;Access help documentation&#39;,
      category: &#39;help&#39;,
      action: () => this.openHelp(),
      shortcut: &#39;F1&#39;,
    });

    this.registerCommand(&#39;contact_support&#39;, {
      title: &#39;Contact Support&#39;,
      description: &#39;Get in touch with support team&#39;,
      category: &#39;help&#39;,
      action: () => this.contactSupport(),
      shortcut: &#39;Ctrl+Shift+H&#39;,
    });

    this.registerCommand(&#39;feedback&#39;, {
      title: &#39;Send Feedback&#39;,
      description: &#39;Submit feedback or suggestions&#39;,
      category: &#39;help&#39;,
      action: () => this.openFeedback(),
      shortcut: &#39;Ctrl+Shift+F&#39;,
    });
  }

  // Initialize keyboard shortcuts
  initializeShortcuts() {
    // Global shortcuts
    this.registerShortcut(&#39;Ctrl+K&#39;, () => this.openCommandPalette());
    this.registerShortcut(&#39;Escape&#39;, () => this.closeCommandPalette());
    this.registerShortcut(&#39;F1&#39;, () => this.openHelp());

    // Navigation shortcuts
    this.registerShortcut(&#39;Ctrl+1&#39;, () => this.navigateTo(&#39;/dashboard&#39;));
    this.registerShortcut(&#39;Ctrl+2&#39;, () => this.navigateTo(&#39;/portfolio&#39;));
    this.registerShortcut(&#39;Ctrl+3&#39;, () => this.navigateTo(&#39;/analytics&#39;));
    this.registerShortcut(&#39;Ctrl+,&#39;, () => this.navigateTo(&#39;/settings&#39;));

    // Quick actions
    this.registerShortcut(&#39;Ctrl+T&#39;, () => this.openTradeDialog());
    this.registerShortcut(&#39;Ctrl+Shift+T&#39;, () => this.toggleTheme());
    this.registerShortcut(&#39;Ctrl+Shift+A&#39;, () => this.runAIAnalysis());
  }

  // Register a new command
  registerCommand(id, command) {
    this.commands.set(id, {
      id,
      ...command,
      usage: 0,
      lastUsed: null,
    });
  }

  // Register a keyboard shortcut
  registerShortcut(key, action) {
    this.shortcuts.set(key, action);
  }

  // Search commands
  searchCommands(query) {
    const results = [];
    const lowerQuery = query.toLowerCase();

    for (const [id, command] of this.commands) {
      const score = this.calculateSearchScore(command, lowerQuery);
      if (score > 0) {
        results.push({ ...command, score });
      }
    }

    return results.sort((a, b) => b.score - a.score).slice(0, 10);
  }

  // Calculate search relevance score
  calculateSearchScore(command, query) {
    let score = 0;

    // Title match (highest weight)
    if (command.title.toLowerCase().includes(query)) {
      score += 10;
    }

    // Description match
    if (command.description.toLowerCase().includes(query)) {
      score += 5;
    }

    // Category match
    if (command.category.toLowerCase().includes(query)) {
      score += 3;
    }

    // Usage bonus (frequently used commands get higher scores)
    score += Math.min(command.usage / 10, 2);

    // Favorite bonus
    if (this.favorites.has(command.id)) {
      score += 1;
    }

    return score;
  }

  // Execute a command
  async executeCommand(commandId, params = {}) {
    const command = this.commands.get(commandId);
    if (!command) {
      throw new Error(`Command not found: ${commandId}`);
    }

    try {
      // Update usage statistics
      command.usage++;
      command.lastUsed = Date.now();

      // Add to history
      this.addToHistory(command);

      // Execute the command
      const result = await command.action(params);

      // Log successful execution
      return { success: true, result, command };
    } catch (error) {
      return { success: false, error: error.message, command };
    }
  }

  // Add command to history
  addToHistory(command) {
    this.history.unshift({
      ...command,
      executedAt: Date.now(),
    });

    // Keep only last 50 commands
    this.history = this.history.slice(0, 50);
  }

  // Get command history
  getHistory() {
    return this.history;
  }

  // Toggle favorite status
  toggleFavorite(commandId) {
    if (this.favorites.has(commandId)) {
      this.favorites.delete(commandId);
    } else {
      this.favorites.add(commandId);
    }
  }

  // Get favorite commands
  getFavorites() {
    return Array.from(this.favorites).map((id) => this.commands.get(id));
  }

  // Get commands by category
  getCommandsByCategory(category) {
    return Array.from(this.commands.values()).filter((command) => command.category === category);
  }

  // Get all categories
  getCategories() {
    const categories = new Set();
    for (const command of this.commands.values()) {
      categories.add(command.category);
    }
    return Array.from(categories);
  }

  // Handle keyboard shortcuts
  handleKeyPress(event) {
    const key = this.getKeyFromEvent(event);
    const action = this.shortcuts.get(key);

    if (action) {
      event.preventDefault();
      action();
    }
  }

  // Convert keyboard event to key string
  getKeyFromEvent(event) {
    const keys = [];

    if (event.ctrlKey) keys.push(&#39;Ctrl&#39;);
    if (event.shiftKey) keys.push(&#39;Shift&#39;);
    if (event.altKey) keys.push(&#39;Alt&#39;);
    if (event.metaKey) keys.push(&#39;Meta&#39;);

    if (
      event.key !==&#39;Control&#39; &&
      event.key !==&#39;Shift&#39; &&
      event.key !==&#39;Alt&#39; &&
      event.key !==&#39;Meta&#39;
    ) {
      keys.push(event.key.toUpperCase());
    }

    return keys.join(&#39;+&#39;);
  }

  // Navigation methods
  navigateTo(path) {
    // In a real app, this would use React Router or similar
    window.history.pushState({}, &#39;&#39;, path);
    window.dispatchEvent(new PopStateEvent(&#39;popstate&#39;));
  }

  // AI Analysis methods
  async runAIAnalysis() {
    const data = {
      portfolio: liveDataService.getCachedData(&#39;portfolio&#39;),
      market: liveDataService.getCachedData(&#39;market&#39;),
      performance: liveDataService.getCachedData(&#39;performance&#39;),
    };

    return await aiService.generateInsights(data);
  }

  async generateReport() {
    const data = {
      portfolio: liveDataService.getCachedData(&#39;portfolio&#39;),
      market: liveDataService.getCachedData(&#39;market&#39;),
      performance: liveDataService.getCachedData(&#39;performance&#39;),
    };

    return await aiService.executeAction(&#39;generate_report&#39;, data);
  }

  async optimizePortfolio() {
    const portfolioData = liveDataService.getCachedData(&#39;portfolio&#39;);
    return await aiService.executeAction(&#39;optimize_allocation&#39;, {
      constraints: { maxRisk: 0.3 },
      objectives: { targetReturn: 0.1 } });
  }

  async assessRisk() {
    const data = {
      portfolio: liveDataService.getCachedData(&#39;portfolio&#39;),
      market: liveDataService.getCachedData(&#39;market&#39;),
    };

    return await aiService.assessRisk(data);
  }

  async rebalancePortfolio() {
    const currentAllocation = { stocks: 0.6, bonds: 0.3, cash: 0.1 };
    const targetAllocation = { stocks: 0.65, bonds: 0.25, cash: 0.1 };

    return await aiService.executeAction(&#39;rebalance_portfolio&#39;, {
      currentAllocation,
      targetAllocation,
    });
  }

  // UI methods
  openCommandPalette() {
    // This would trigger the command palette UI
    window.dispatchEvent(new CustomEvent(&#39;openCommandPalette&#39;));
  }

  closeCommandPalette() {
    window.dispatchEvent(new CustomEvent(&#39;closeCommandPalette&#39;));
  }

  openTradeDialog() {
    window.dispatchEvent(new CustomEvent(&#39;openTradeDialog&#39;));
  }

  openLiveDataPanel() {
    window.dispatchEvent(new CustomEvent(&#39;openLiveDataPanel&#39;));
  }

  openPerformancePanel() {
    window.dispatchEvent(new CustomEvent(&#39;openPerformancePanel&#39;));
  }

  openHelp() {
    window.open(&#39;/help&#39;, &#39;_blank&#39;);
  }

  contactSupport() {
    window.open(&#39;mailto:support@suggestlyg4plus.io&#39;, &#39;_blank&#39;);
  }

  openFeedback() {
    window.dispatchEvent(new CustomEvent(&#39;openFeedback&#39;));
  }

  // System methods
  toggleTheme() {
    const currentTheme = document.documentElement.classList.contains(&#39;dark&#39;) ? &#39;dark&#39; : &#39;light&#39;;
    const newTheme = currentTheme === &#39;dark&#39; ? &#39;light&#39; : &#39;dark&#39;;

    document.documentElement.classList.toggle(&#39;dark&#39;);
    localStorage.setItem(&#39;theme&#39;, newTheme);

    window.dispatchEvent(new CustomEvent(&#39;themeChanged&#39;, { detail: { theme: newTheme } }));
  }

  toggleVoiceCommands() {
    window.dispatchEvent(new CustomEvent(&#39;toggleVoiceCommands&#39;));
  }

  toggleAccessibilityMode() {
    window.dispatchEvent(new CustomEvent(&#39;toggleAccessibilityMode&#39;));
  }

  exportData() {
    const data = {
      portfolio: liveDataService.getCachedData(&#39;portfolio&#39;),
      market: liveDataService.getCachedData(&#39;market&#39;),
      performance: liveDataService.getCachedData(&#39;performance&#39;),
      timestamp: Date.now(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: &#39;application/json&#39; });
    const url = URL.createObjectURL(blob);
    const a = document.createElement(&#39;a&#39;);
    a.href = url;
    a.download = `suggestly-data-${new Date().toISOString().split(&#39;T&#39;)[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  // Get command suggestions based on context
  getContextualSuggestions(context) {
    const suggestions = [];

    switch (context) {
      case &#39;portfolio&#39;:
        suggestions.push(
          this.commands.get(&#39;optimize_portfolio&#39;),
          this.commands.get(&#39;rebalance_portfolio&#39;),
          this.commands.get(&#39;risk_assessment&#39;)
        );
        break;
      case &#39;trading&#39;:
        suggestions.push(
          this.commands.get(&#39;place_trade&#39;),
          this.commands.get(&#39;view_orders&#39;),
          this.commands.get(&#39;market_data&#39;)
        );
        break;
      case &#39;analytics&#39;:
        suggestions.push(
          this.commands.get(&#39;ai_analysis&#39;),
          this.commands.get(&#39;generate_report&#39;),
          this.commands.get(&#39;performance_metrics&#39;)
        );
        break;
      default:
        suggestions.push(
          this.commands.get(&#39;dashboard&#39;),
          this.commands.get(&#39;ai_analysis&#39;),
          this.commands.get(&#39;help&#39;)
        );
    }

    return suggestions.filter(Boolean);
  }

  // Get command statistics
  getCommandStats() {
    const stats = {
      totalCommands: this.commands.size,
      totalExecutions: 0,
      mostUsed: [],
      recentlyUsed: [],
      categories: {} };

    for (const command of this.commands.values()) {
      stats.totalExecutions += command.usage;

      if (!stats.categories[command.category]) {
        stats.categories[command.category] = 0;
      }
      stats.categories[command.category]++;
    }

    // Get most used commands
    stats.mostUsed = Array.from(this.commands.values())
      .sort((a, b) => b.usage - a.usage)
      .slice(0, 5);

    // Get recently used commands
    stats.recentlyUsed = this.history.slice(0, 5);

    return stats;
  }
}

// Create singleton instance
const commandPaletteService = new CommandPaletteService();

export default commandPaletteService;
