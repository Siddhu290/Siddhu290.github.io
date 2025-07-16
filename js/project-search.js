// Project Search and Filter Module
class ProjectSearchFilter {
    constructor() {
        this.projects = [];
        this.filteredProjects = [];
        this.currentFilter = 'all';
        this.currentSearch = '';
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadProjects();
    }

    bindEvents() {
        // Search input
        const searchInput = document.getElementById('project-search');
        const clearSearch = document.getElementById('clear-search');

        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });
        }

        if (clearSearch) {
            clearSearch.addEventListener('click', () => {
                this.clearSearch();
            });
        }

        // Filter buttons
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleFilter(e.target.dataset.filter);
                this.updateFilterButtons(e.target);
            });
        });

        // Reset filters button
        const resetBtn = document.getElementById('reset-filters');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                this.resetFilters();
            });
        }
    }

    handleSearch(searchTerm) {
        this.currentSearch = searchTerm.toLowerCase().trim();
        
        // Show/hide clear button
        const clearBtn = document.getElementById('clear-search');
        if (clearBtn) {
            clearBtn.classList.toggle('hidden', this.currentSearch === '');
        }

        this.applyFilters();
        
        // Track search analytics
        if (window.analyticsManager && searchTerm.length > 2) {
            window.analyticsManager.trackButtonClick(`Search: ${searchTerm}`, 'Project Search');
        }
    }

    handleFilter(filter) {
        this.currentFilter = filter;
        this.applyFilters();
        
        // Track filter analytics
        if (window.analyticsManager) {
            window.analyticsManager.trackButtonClick(`Filter: ${filter}`, 'Project Filter');
        }
    }

    updateFilterButtons(activeBtn) {
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => btn.classList.remove('active'));
        activeBtn.classList.add('active');
    }

    applyFilters() {
        let filtered = [...this.projects];

        // Apply category filter
        if (this.currentFilter !== 'all') {
            filtered = filtered.filter(project => {
                return project.tags.includes(this.currentFilter) || 
                       project.language?.toLowerCase() === this.currentFilter ||
                       project.category?.toLowerCase() === this.currentFilter;
            });
        }

        // Apply search filter
        if (this.currentSearch) {
            filtered = filtered.filter(project => {
                return project.name.toLowerCase().includes(this.currentSearch) ||
                       project.description.toLowerCase().includes(this.currentSearch) ||
                       project.tags.some(tag => tag.toLowerCase().includes(this.currentSearch)) ||
                       (project.language && project.language.toLowerCase().includes(this.currentSearch));
            });
        }

        this.filteredProjects = filtered;
        this.renderProjects();
        this.updateResultsCounter();
    }

    clearSearch() {
        const searchInput = document.getElementById('project-search');
        if (searchInput) {
            searchInput.value = '';
            this.handleSearch('');
        }
    }

    resetFilters() {
        this.currentFilter = 'all';
        this.currentSearch = '';
        
        // Reset UI
        const searchInput = document.getElementById('project-search');
        if (searchInput) {
            searchInput.value = '';
        }
        
        const firstFilterBtn = document.querySelector('.filter-btn[data-filter="all"]');
        if (firstFilterBtn) {
            this.updateFilterButtons(firstFilterBtn);
        }
        
        this.applyFilters();
    }

    updateResultsCounter() {
        const visibleCount = document.getElementById('visible-count');
        const totalCount = document.getElementById('total-count');
        const noResults = document.getElementById('no-results');
        const projectsContainer = document.getElementById('detailed-projects-container');

        if (visibleCount) visibleCount.textContent = this.filteredProjects.length;
        if (totalCount) totalCount.textContent = this.projects.length;

        // Show/hide no results message
        if (noResults && projectsContainer) {
            if (this.filteredProjects.length === 0) {
                noResults.classList.remove('hidden');
                projectsContainer.classList.add('hidden');
            } else {
                noResults.classList.add('hidden');
                projectsContainer.classList.remove('hidden');
            }
        }
    }

    loadProjects() {
        // Define detailed project data
        this.projects = [
            {
                name: 'Mood Mate - Emotion-Aware Chatbot',
                description: 'AI-powered emotional intelligence platform with facial expression detection and sentiment analysis',
                image: 'https://images.unsplash.com/photo-1676271115998-7b55c8ab5ddf?w=400',
                tags: ['ai', 'python', 'opencv', 'django'],
                category: 'ai',
                language: 'Python',
                github: 'https://github.com/Siddhu290/Mood_Mate',
                tech: ['Python', 'OpenCV', 'NLP', 'Django', 'MongoDB'],
                features: ['Facial Expression Detection', 'Sentiment Analysis', 'Mood Tracking', 'Mental Wellness Support']
            },
            {
                name: 'Personal Finance Tracker',
                description: 'Smart financial management application with visual analytics and budget tracking',
                image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400',
                tags: ['web', 'python', 'django', 'fullstack'],
                category: 'web',
                language: 'Python',
                github: 'https://github.com/Siddhu290/Personal-Finance-Tracker',
                tech: ['Django', 'Chart.js', 'SQLite', 'HTML/CSS'],
                features: ['Expense Categorization', 'Budget Tracking', 'Savings Alerts', 'Interactive Visualizations']
            },
            {
                name: 'Nextlevel Foodies',
                description: 'Modern food delivery platform with user-friendly interface and real-time ordering',
                image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400',
                tags: ['web', 'javascript', 'frontend'],
                category: 'web',
                language: 'JavaScript',
                github: 'https://github.com/Siddhu290/Nextlevel-foodies',
                tech: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
                features: ['Real-time Ordering', 'Restaurant Management', 'Delivery Tracking', 'Mobile Responsive']
            },
            {
                name: 'Online Cloth Rental Website',
                description: 'Sustainable fashion rental platform with comprehensive booking system',
                image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
                tags: ['web', 'fullstack', 'ecommerce'],
                category: 'web',
                language: 'Full-Stack',
                github: 'https://github.com/Siddhu290/online-cloth-rental-website',
                tech: ['Full-Stack Development', 'Payment Integration', 'User Management'],
                features: ['Rental Marketplace', 'Booking System', 'User Management', 'Payment Gateway']
            },
            {
                name: 'Machine Learning Projects',
                description: 'Comprehensive collection of ML algorithms and implementations',
                image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400',
                tags: ['ai', 'python', 'ml'],
                category: 'ai',
                language: 'Python',
                github: 'https://github.com/Siddhu290/Machine_Learning',
                tech: ['Python', 'scikit-learn', 'Jupyter Notebooks', 'Data Analysis'],
                features: ['Supervised Learning', 'Unsupervised Learning', 'Data Analysis', 'AI Implementations']
            }
        ];

        this.applyFilters();
    }

    renderProjects() {
        const container = document.getElementById('detailed-projects-container');
        if (!container) return;

        container.innerHTML = '';

        this.filteredProjects.forEach((project, index) => {
            const projectCard = this.createProjectCard(project, index);
            container.appendChild(projectCard);
        });

        // Add animation
        this.animateProjects();
    }

    createProjectCard(project, index) {
        const card = document.createElement('div');
        card.className = 'project-card opacity-0 transform translate-y-8';
        card.style.animationDelay = `${index * 0.1}s`;

        card.innerHTML = `
            <div class="relative overflow-hidden rounded-t-xl">
                <img src="${project.image}" alt="${project.name}" class="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110">
                <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div class="absolute top-4 right-4">
                    <span class="px-2 py-1 bg-neon-blue text-white text-xs rounded-full font-medium">
                        ${project.language}
                    </span>
                </div>
            </div>
            
            <div class="p-6">
                <h3 class="text-xl font-semibold mb-2 text-gray-900 dark:text-white group-hover:text-neon-blue transition-colors">
                    ${project.name}
                </h3>
                <p class="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                    ${project.description}
                </p>
                
                <div class="flex flex-wrap gap-1 mb-4">
                    ${project.tech.slice(0, 3).map(tech => `
                        <span class="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full">
                            ${tech}
                        </span>
                    `).join('')}
                    ${project.tech.length > 3 ? `<span class="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full">+${project.tech.length - 3}</span>` : ''}
                </div>
                
                <div class="flex justify-between items-center">
                    <a href="${project.github}" target="_blank" class="cta-button primary text-sm" onclick="if(window.analyticsManager) window.analyticsManager.trackProjectView('${project.name}', 'Project Card')">
                        <i class="fab fa-github mr-1"></i>
                        View Code
                    </a>
                    <button class="text-neon-blue hover:text-neon-purple transition-colors" onclick="this.parentElement.parentElement.parentElement.querySelector('.project-details').classList.toggle('hidden')">
                        <i class="fas fa-info-circle"></i>
                    </button>
                </div>
                
                <div class="project-details hidden mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <h4 class="font-medium text-gray-900 dark:text-white mb-2">Key Features:</h4>
                    <ul class="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                        ${project.features.map(feature => `<li>• ${feature}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;

        return card;
    }

    animateProjects() {
        const cards = document.querySelectorAll('.project-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.remove('opacity-0', 'translate-y-8');
                card.classList.add('opacity-100', 'translate-y-0');
            }, index * 100);
        });
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize if we're on the projects page
    if (document.getElementById('detailed-projects-container')) {
        const projectSearchFilter = new ProjectSearchFilter();
        window.projectSearchFilter = projectSearchFilter;
    }
});
