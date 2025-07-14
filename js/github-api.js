// GitHub API Integration
class GitHubAPI {
    constructor() {
        this.baseURL = 'https://api.github.com';
        this.username = 'Siddhu290'; // Your actual GitHub username
        this.cache = new Map();
        this.cacheExpiry = 5 * 60 * 1000; // 5 minutes
    }

    // Set GitHub username
    setUsername(username) {
        this.username = username;
        this.cache.clear(); // Clear cache when username changes
    }

    // Generic API request method with caching
    async makeRequest(endpoint, useCache = true) {
        const cacheKey = endpoint;
        
        // Check cache first
        if (useCache && this.cache.has(cacheKey)) {
            const cached = this.cache.get(cacheKey);
            if (Date.now() - cached.timestamp < this.cacheExpiry) {
                return cached.data;
            }
        }

        try {
            const response = await fetch(`${this.baseURL}${endpoint}`, {
                headers: {
                    'Accept': 'application/vnd.github.v3+json',
                    'User-Agent': 'Portfolio-Website'
                }
            });

            if (!response.ok) {
                throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
            }

            const data = await response.json();
            
            // Cache the result
            if (useCache) {
                this.cache.set(cacheKey, {
                    data,
                    timestamp: Date.now()
                });
            }

            return data;
        } catch (error) {
            console.error('GitHub API request failed:', error);
            throw error;
        }
    }

    // Get user profile information
    async getUserProfile() {
        try {
            return await this.makeRequest(`/users/${this.username}`);
        } catch (error) {
            console.error('Failed to fetch user profile:', error);
            return this.getMockUserProfile();
        }
    }

    // Get user repositories
    async getRepositories(page = 1, perPage = 6) {
        try {
            const repos = await this.makeRequest(
                `/users/${this.username}/repos?sort=updated&direction=desc&page=${page}&per_page=${perPage}`
            );
            
            // Filter out forks and sort by stars
            return repos
                .filter(repo => !repo.fork)
                .sort((a, b) => b.stargazers_count - a.stargazers_count)
                .slice(0, perPage);
        } catch (error) {
            console.error('Failed to fetch repositories:', error);
            return this.getMockRepositories();
        }
    }

    // Get pinned repositories (requires GraphQL, using alternative approach)
    async getPinnedRepositories() {
        try {
            // Get all repos and simulate pinned by selecting the most starred ones
            const allRepos = await this.makeRequest(`/users/${this.username}/repos?sort=updated&direction=desc&per_page=10`);
            const filteredRepos = allRepos.filter(repo => !repo.fork);
            
            // Get key repositories based on your actual projects
            const priorityRepos = [
                'Personal-Finance-Tracker',
                'Mood_Mate', 
                'Machine_Learning',
                'Hand-Gestures',
                'CI',
                'ANN'
            ];
            
            // Prioritize specific repos, then add others
            const pinnedRepos = [];
            
            // First add priority repos if they exist
            priorityRepos.forEach(name => {
                const repo = filteredRepos.find(r => r.name === name);
                if (repo) {
                    pinnedRepos.push(repo);
                }
            });
            
            // Fill remaining slots with other repos
            const remainingRepos = filteredRepos.filter(r => !priorityRepos.includes(r.name));
            pinnedRepos.push(...remainingRepos);
            
            return pinnedRepos.slice(0, 6);
        } catch (error) {
            console.error('Failed to fetch pinned repositories:', error);
            return this.getMockRepositories();
        }
    }

    // Get repository languages
    async getRepositoryLanguages(repoName) {
        try {
            return await this.makeRequest(`/repos/${this.username}/${repoName}/languages`);
        } catch (error) {
            console.error(`Failed to fetch languages for ${repoName}:`, error);
            return {};
        }
    }

    // Get user's contribution activity
    async getContributionActivity() {
        try {
            // GitHub doesn't provide contribution data via REST API
            // This would require GraphQL or scraping
            // Returning mock data for now
            return this.getMockContributionActivity();
        } catch (error) {
            console.error('Failed to fetch contribution activity:', error);
            return this.getMockContributionActivity();
        }
    }

    // Format repository data for display
    formatRepositoryData(repo) {
        // Enhanced descriptions for your projects
        const descriptions = {
            'Personal-Finance-Tracker': 'A comprehensive personal finance tracking application with budget management, expense categorization, and financial insights dashboard.',
            'Mood_Mate': 'AI-powered emotional intelligence platform that combines text sentiment analysis with facial expression recognition to understand emotions, track mood patterns, and provide empathetic responses.',
            'Machine_Learning': 'Comprehensive collection of machine learning projects and algorithms implemented in Python, including supervised and unsupervised learning models with practical applications.',
            'Hand-Gestures': 'Computer vision project for real-time hand gesture recognition using OpenCV and machine learning for interactive applications and accessibility features.',
            'CI': 'Computational Intelligence projects featuring neural networks, genetic algorithms, and fuzzy logic implementations for solving complex optimization problems.',
            'ANN': 'Artificial Neural Network implementations from scratch, including backpropagation, deep learning architectures, and practical applications in pattern recognition.',
            'DC': 'Data Communication and networking projects exploring protocols, network design, and communication systems.',
            'CL': 'Computational Learning projects implementing various learning algorithms and educational tools.',
            'SL': 'Statistical Learning implementations covering regression, classification, and statistical modeling techniques.',
            'Siddhu290': 'Personal GitHub profile repository showcasing skills and project overview.'
        };

        const topics = {
            'Personal-Finance-Tracker': ['finance', 'tracker', 'budget', 'personal-finance', 'dashboard'],
            'Mood_Mate': ['ai', 'sentiment-analysis', 'emotion-recognition', 'facial-recognition', 'mood-tracking'],
            'Machine_Learning': ['machine-learning', 'python', 'data-science', 'algorithms', 'jupyter-notebook'],
            'Hand-Gestures': ['computer-vision', 'opencv', 'hand-gesture', 'recognition', 'accessibility'],
            'CI': ['computational-intelligence', 'neural-networks', 'genetic-algorithms', 'optimization'],
            'ANN': ['artificial-neural-networks', 'deep-learning', 'backpropagation', 'pattern-recognition'],
            'DC': ['data-communication', 'networking', 'protocols'],
            'CL': ['computational-learning', 'algorithms', 'education'],
            'SL': ['statistical-learning', 'regression', 'classification', 'statistics'],
            'Siddhu290': ['profile', 'portfolio', 'github']
        };

        return {
            id: repo.id,
            name: repo.name,
            fullName: repo.full_name,
            description: descriptions[repo.name] || repo.description || 'Innovative project showcasing modern development practices',
            url: repo.html_url,
            homepage: repo.homepage,
            language: repo.language,
            stars: repo.stargazers_count,
            forks: repo.forks_count,
            topics: topics[repo.name] || repo.topics || [],
            updatedAt: new Date(repo.updated_at),
            createdAt: new Date(repo.created_at),
            isPrivate: repo.private,
            defaultBranch: repo.default_branch
        };
    }

    // Get language color for visualization
    getLanguageColor(language) {
        const colors = {
            'JavaScript': '#f1e05a',
            'TypeScript': '#2b7489',
            'Python': '#3572A5',
            'Java': '#b07219',
            'C++': '#f34b7d',
            'C#': '#239120',
            'PHP': '#4F5D95',
            'Ruby': '#701516',
            'Go': '#00ADD8',
            'Rust': '#dea584',
            'Swift': '#ffac45',
            'Kotlin': '#F18E33',
            'HTML': '#e34c26',
            'CSS': '#1572B6',
            'Vue': '#4FC08D',
            'React': '#61DAFB',
            'Angular': '#DD0031',
            'Svelte': '#ff3e00'
        };
        
        return colors[language] || '#586069';
    }

    // Mock data for fallback/demo purposes
    getMockUserProfile() {
        return {
            login: 'developer',
            name: 'Full Stack Developer',
            bio: 'Passionate developer creating innovative solutions',
            public_repos: 25,
            followers: 150,
            following: 80,
            avatar_url: 'https://via.placeholder.com/150',
            html_url: 'https://github.com/developer'
        };
    }

    getMockRepositories() {
        return [
            {
                id: 1,
                name: 'Personal-Finance-Tracker',
                full_name: 'Siddhu290/Personal-Finance-Tracker',
                description: 'A comprehensive personal finance tracking application with budget management, expense categorization, and financial insights dashboard.',
                html_url: 'https://github.com/Siddhu290/Personal-Finance-Tracker',
                homepage: null,
                language: 'HTML',
                stargazers_count: 2,
                forks_count: 0,
                topics: ['finance', 'tracker', 'budget', 'personal-finance', 'dashboard'],
                updated_at: '2025-07-08T05:03:32Z',
                created_at: '2025-07-08T04:59:02Z',
                private: false,
                default_branch: 'main'
            },
            {
                id: 2,
                name: 'Mood_Mate',
                full_name: 'Siddhu290/Mood_Mate',
                description: 'MoodMate is an AI-powered emotional intelligence platform that combines text sentiment analysis with facial expression recognition to understand emotions, track mood patterns, and provide empathetic responses.',
                html_url: 'https://github.com/Siddhu290/Mood_Mate',
                homepage: null,
                language: 'JavaScript',
                stargazers_count: 1,
                forks_count: 0,
                topics: ['ai', 'sentiment-analysis', 'emotion-recognition', 'facial-recognition', 'mood-tracking'],
                updated_at: '2025-04-09T09:02:47Z',
                created_at: '2025-04-09T07:51:15Z',
                private: false,
                default_branch: 'main'
            },
            {
                id: 3,
                name: 'Machine_Learning',
                full_name: 'Siddhu290/Machine_Learning',
                description: 'Comprehensive collection of machine learning projects and algorithms implemented in Python, including supervised and unsupervised learning models with practical applications.',
                html_url: 'https://github.com/Siddhu290/Machine_Learning',
                homepage: null,
                language: 'Jupyter Notebook',
                stargazers_count: 3,
                forks_count: 1,
                topics: ['machine-learning', 'python', 'data-science', 'algorithms', 'jupyter-notebook'],
                updated_at: '2025-07-05T08:49:13Z',
                created_at: '2024-06-28T06:43:56Z',
                private: false,
                default_branch: 'main'
            },
            {
                id: 4,
                name: 'Hand-Gestures',
                full_name: 'Siddhu290/Hand-Gestures',
                description: 'Computer vision project for real-time hand gesture recognition using OpenCV and machine learning for interactive applications and accessibility features.',
                html_url: 'https://github.com/Siddhu290/Hand-Gestures',
                homepage: null,
                language: 'Python',
                stargazers_count: 2,
                forks_count: 0,
                topics: ['computer-vision', 'opencv', 'hand-gesture', 'recognition', 'accessibility'],
                updated_at: '2025-07-05T08:07:02Z',
                created_at: '2025-07-05T08:07:02Z',
                private: false,
                default_branch: 'main'
            },
            {
                id: 5,
                name: 'CI',
                full_name: 'Siddhu290/CI',
                description: 'Computational Intelligence projects featuring neural networks, genetic algorithms, and fuzzy logic implementations for solving complex optimization problems.',
                html_url: 'https://github.com/Siddhu290/CI',
                homepage: null,
                language: 'Jupyter Notebook',
                stargazers_count: 1,
                forks_count: 0,
                topics: ['computational-intelligence', 'neural-networks', 'genetic-algorithms', 'optimization'],
                updated_at: '2025-04-27T15:16:23Z',
                created_at: '2025-04-27T15:15:32Z',
                private: false,
                default_branch: 'main'
            },
            {
                id: 6,
                name: 'ANN',
                full_name: 'Siddhu290/ANN',
                description: 'Artificial Neural Network implementations from scratch, including backpropagation, deep learning architectures, and practical applications in pattern recognition.',
                html_url: 'https://github.com/Siddhu290/ANN',
                homepage: null,
                language: 'Python',
                stargazers_count: 1,
                forks_count: 0,
                topics: ['artificial-neural-networks', 'deep-learning', 'backpropagation', 'pattern-recognition'],
                updated_at: '2024-11-07T11:16:48Z',
                created_at: '2024-11-07T11:16:02Z',
                private: false,
                default_branch: 'main'
            }
        ];
    }

    getMockContributionActivity() {
        return {
            totalContributions: 1247,
            weeks: Array.from({ length: 52 }, (_, i) => ({
                week: i,
                days: Array.from({ length: 7 }, (_, j) => ({
                    date: new Date(2024, 0, i * 7 + j + 1),
                    contributionCount: Math.floor(Math.random() * 10)
                }))
            }))
        };
    }

    // Helper method to format date
    formatDate(date) {
        return new Intl.DateTimeFormat('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        }).format(date);
    }

    // Helper method to format numbers (e.g., 1.2k instead of 1200)
    formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'k';
        }
        return num.toString();
    }

    // Helper method to get relative time
    getRelativeTime(date) {
        const now = new Date();
        const diff = now - date;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        
        if (days === 0) return 'today';
        if (days === 1) return 'yesterday';
        if (days < 7) return `${days} days ago`;
        if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
        if (days < 365) return `${Math.floor(days / 30)} months ago`;
        return `${Math.floor(days / 365)} years ago`;
    }
}

// GitHub Projects Display Manager
class GitHubProjectsManager {
    constructor() {
        this.githubAPI = new GitHubAPI();
        this.projectsContainer = document.getElementById('projects-container');
        this.isLoading = false;
    }

    // Initialize and load projects
    async init(username = null) {
        if (username) {
            this.githubAPI.setUsername(username);
        }
        
        await this.loadProjects();
    }

    // Load and display projects
    async loadProjects() {
        if (this.isLoading || !this.projectsContainer) return;
        
        this.isLoading = true;
        this.showLoadingState();

        try {
            const repositories = await this.githubAPI.getPinnedRepositories();
            await this.displayProjects(repositories);
        } catch (error) {
            console.error('Failed to load projects:', error);
            this.showErrorState();
        } finally {
            this.isLoading = false;
        }
    }

    // Display projects in the container
    async displayProjects(repositories) {
        if (!this.projectsContainer) return;

        this.projectsContainer.innerHTML = '';

        for (const repo of repositories) {
            const formattedRepo = this.githubAPI.formatRepositoryData(repo);
            const projectCard = await this.createProjectCard(formattedRepo);
            this.projectsContainer.appendChild(projectCard);
        }

        // Trigger animations for new cards
        if (window.animationManager) {
            window.animationManager.setupProjectAnimations();
        }
    }

    // Create individual project card
    async createProjectCard(repo) {
        const card = document.createElement('div');
        card.className = 'project-card fade-in';
        
        // Get language colors for topics
        const languageColor = this.githubAPI.getLanguageColor(repo.language);
        
        // Format stats
        const stars = this.githubAPI.formatNumber(repo.stars);
        const forks = this.githubAPI.formatNumber(repo.forks);
        const updatedTime = this.githubAPI.getRelativeTime(repo.updatedAt);

        card.innerHTML = `
            <div class="flex items-start justify-between mb-4">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-neon-blue transition-colors">
                    ${repo.name}
                </h3>
                <div class="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                    ${repo.language ? `
                        <span class="flex items-center">
                            <span class="w-3 h-3 rounded-full mr-1" style="background-color: ${languageColor}"></span>
                            ${repo.language}
                        </span>
                    ` : ''}
                </div>
            </div>
            
            <p class="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                ${repo.description}
            </p>
            
            ${repo.topics.length > 0 ? `
                <div class="flex flex-wrap gap-2 mb-4">
                    ${repo.topics.slice(0, 3).map(topic => `
                        <span class="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-full">
                            ${topic}
                        </span>
                    `).join('')}
                    ${repo.topics.length > 3 ? `
                        <span class="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full">
                            +${repo.topics.length - 3}
                        </span>
                    ` : ''}
                </div>
            ` : ''}
            
            <div class="project-meta flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                <div class="flex items-center space-x-4">
                    <span class="flex items-center">
                        <i class="fas fa-star mr-1"></i>
                        ${stars}
                    </span>
                    <span class="flex items-center">
                        <i class="fas fa-code-branch mr-1"></i>
                        ${forks}
                    </span>
                </div>
                <span>Updated ${updatedTime}</span>
            </div>
            
            <div class="project-links flex space-x-3">
                <a href="${repo.url}" target="_blank" rel="noopener noreferrer" 
                   class="inline-flex items-center px-3 py-1 bg-neon-blue text-white rounded-md text-sm font-medium hover:bg-blue-600 transition-colors">
                    <i class="fab fa-github mr-2"></i>
                    View Code
                </a>
                ${repo.homepage ? `
                    <a href="${repo.homepage}" target="_blank" rel="noopener noreferrer" 
                       class="inline-flex items-center px-3 py-1 text-neon-blue hover:text-blue-600 transition-colors text-sm font-medium">
                        <i class="fas fa-external-link-alt mr-2"></i>
                        Live Demo
                    </a>
                ` : ''}
            </div>
        `;

        return card;
    }

    // Show loading state
    showLoadingState() {
        if (!this.projectsContainer) return;
        
        this.projectsContainer.innerHTML = `
            <div class="project-skeleton"></div>
            <div class="project-skeleton"></div>
            <div class="project-skeleton"></div>
        `;
    }

    // Show error state
    showErrorState() {
        if (!this.projectsContainer) return;
        
        this.projectsContainer.innerHTML = `
            <div class="col-span-full text-center py-12">
                <i class="fas fa-exclamation-triangle text-4xl text-gray-400 mb-4"></i>
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Failed to load projects
                </h3>
                <p class="text-gray-600 dark:text-gray-300 mb-4">
                    Unable to fetch projects from GitHub. Please try again later.
                </p>
                <button onclick="githubProjectsManager.loadProjects()" 
                        class="cta-button primary">
                    <i class="fas fa-redo mr-2"></i>
                    Retry
                </button>
            </div>
        `;
    }

    // Method to update username and reload
    updateUsername(username) {
        this.githubAPI.setUsername(username);
        this.loadProjects();
    }
}

// Initialize GitHub projects manager
const githubProjectsManager = new GitHubProjectsManager();

// Auto-initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        githubProjectsManager.init();
    });
} else {
    githubProjectsManager.init();
}

// Export for use in other modules
window.githubAPI = new GitHubAPI();
window.githubProjectsManager = githubProjectsManager;
