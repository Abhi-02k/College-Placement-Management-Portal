class CareerChatbot {
    constructor() {
        this.chatMessages = document.getElementById('chatMessages');
        this.messageInput = document.getElementById('messageInput');
        this.sendButton = document.getElementById('sendButton');
        this.companiesCount = document.getElementById('companiesCount');
        this.activeFilters = document.getElementById('activeFilters');
        
        this.currentFilters = {
            industry: '',
            location: '',
            experienceLevel: ''
        };
        
        this.conversationHistory = [];
        this.isWaitingForResponse = false;
        
        this.initializeEventListeners();
        this.updateStats();
    }
    
    initializeEventListeners() {
        this.sendButton.addEventListener('click', () => this.sendMessage());
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        
        // Quick action buttons
        document.querySelectorAll('.quick-action').forEach(button => {
            button.addEventListener('click', (e) => {
                const query = e.target.closest('.quick-action').dataset.query;
                this.messageInput.value = query;
                this.sendMessage();
            });
        });
        
        // Filter change listeners
        document.getElementById('industryFilter').addEventListener('change', (e) => {
            this.currentFilters.industry = e.target.value;
            this.updateStats();
            this.applyFilters();
        });
        
        document.getElementById('locationFilter').addEventListener('change', (e) => {
            this.currentFilters.location = e.target.value;
            this.updateStats();
            this.applyFilters();
        });
        
        document.getElementById('experienceFilter').addEventListener('change', (e) => {
            this.currentFilters.experienceLevel = e.target.value;
            this.updateStats();
            this.applyFilters();
        });
    }
    
    sendMessage() {
        const message = this.messageInput.value.trim();
        if (!message || this.isWaitingForResponse) return;
        
        this.addMessage(message, 'user');
        this.messageInput.value = '';
        this.isWaitingForResponse = true;
        
        // Show typing indicator
        this.showTypingIndicator();
        
        // Process message with delay for realistic chat experience
        setTimeout(() => {
            this.processMessage(message);
        }, 1000);
    }
    
    addMessage(content, sender, companies = null) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = sender === 'user' ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>';
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        
        const bubble = document.createElement('div');
        bubble.className = 'message-bubble';
        
        if (companies && companies.length > 0) {
            // Create company cards
            const companiesHtml = companies.map(company => this.createCompanyCard(company)).join('');
            bubble.innerHTML = `<p>${content}</p><div class="companies-list">${companiesHtml}</div>`;
        } else {
            bubble.innerHTML = `<p>${content}</p>`;
        }
        
        const time = document.createElement('span');
        time.className = 'message-time';
        time.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        contentDiv.appendChild(bubble);
        contentDiv.appendChild(time);
        
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(contentDiv);
        
        this.chatMessages.appendChild(messageDiv);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        
        this.conversationHistory.push({
            sender: sender,
            content: content,
            timestamp: new Date()
        });
    }
    
    createCompanyCard(company) {
        const tagsHtml = company.tags.map(tag => `<span class="company-tag">${tag}</span>`).join('');
        const positionsHtml = company.positions.slice(0, 3).map(pos => `<span class="company-tag">${pos}</span>`).join('');
        
        return `
            <div class="company-card">
                <div class="company-header">
                    <div>
                        <div class="company-name">${company.name}</div>
                        <div class="company-industry">${company.industry} • ${company.location}</div>
                    </div>
                    <div class="company-rating">
                        <i class="fas fa-star"></i>
                        <span>${company.rating}</span>
                    </div>
                </div>
                <div class="company-description">${company.description}</div>
                <div class="company-tags">
                    ${tagsHtml}
                </div>
                <div class="company-tags">
                    <strong>Positions:</strong> ${positionsHtml}
                </div>
                <div class="company-actions">
                    <a href="${company.applicationLink}" target="_blank" class="company-action primary">
                        <i class="fas fa-external-link-alt"></i>
                        Apply Now
                    </a>
                    <a href="${company.website}" target="_blank" class="company-action">
                        <i class="fas fa-info-circle"></i>
                        Learn More
                    </a>
                </div>
            </div>
        `;
    }
    
    showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message typing-indicator';
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <div class="message-bubble">
                    <div class="typing">
                        <span class="loading"></span>
                        <span>Career Assistant is thinking...</span>
                    </div>
                </div>
            </div>
        `;
        
        this.chatMessages.appendChild(typingDiv);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }
    
    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
    
    processMessage(message) {
        this.hideTypingIndicator();
        this.isWaitingForResponse = false;
        
        const lowerMessage = message.toLowerCase();
        
        // Handle greetings
        if (this.isGreeting(lowerMessage)) {
            this.addMessage("Hello! I'm here to help you find companies that match your career goals. Tell me about your field of study, interests, or what kind of companies you're looking for!", 'bot');
            return;
        }
        
        // Handle thank you messages
        if (this.isThankYou(lowerMessage)) {
            this.addMessage("You're welcome! I'm always here to help you find the perfect career opportunities. Feel free to ask about specific companies, industries, or locations!", 'bot');
            return;
        }
        
        // Handle help requests
        if (this.isHelpRequest(lowerMessage)) {
            this.addMessage("I can help you find companies in various ways:\n\n• Ask about specific industries (tech, finance, healthcare)\n• Mention your field of study (computer science, business, engineering)\n• Ask about specific companies (Google, Microsoft, etc.)\n• Request remote work opportunities\n• Ask about internships or entry-level positions\n\nTry asking: 'Which tech companies hire computer science students?' or 'Show me finance companies in New York'", 'bot');
            return;
        }
        
        // Extract student profile from message
        const studentProfile = this.extractStudentProfile(lowerMessage);
        
        // Get companies based on the message
        let companies = [];
        let responseMessage = '';
        
        // Check for specific queries
        if (this.isRemoteWorkQuery(lowerMessage)) {
            companies = companiesDatabase.filter(company => company.location === 'remote');
            responseMessage = "Here are some great remote-first companies you can apply to:";
        } else if (this.isInternshipQuery(lowerMessage)) {
            companies = companiesDatabase.filter(company => 
                company.experienceLevels.includes('internship')
            );
            responseMessage = "Here are companies offering excellent internship opportunities:";
        } else if (this.isEntryLevelQuery(lowerMessage)) {
            companies = companiesDatabase.filter(company => 
                company.experienceLevels.includes('entry-level')
            );
            responseMessage = "Here are companies with great entry-level positions for new graduates:";
        } else if (this.isTechCompaniesQuery(lowerMessage)) {
            companies = companiesDatabase.filter(company => company.industry === 'technology');
            responseMessage = "Here are top technology companies you should consider:";
        } else if (this.isFinanceQuery(lowerMessage)) {
            companies = companiesDatabase.filter(company => company.industry === 'finance');
            responseMessage = "Here are leading finance and banking companies:";
        } else if (this.isHealthcareQuery(lowerMessage)) {
            companies = companiesDatabase.filter(company => company.industry === 'healthcare');
            responseMessage = "Here are healthcare and pharmaceutical companies:";
        } else if (this.isConsultingQuery(lowerMessage)) {
            companies = companiesDatabase.filter(company => company.industry === 'consulting');
            responseMessage = "Here are top consulting firms:";
        } else {
            // Use keyword search for general queries
            companies = getCompaniesByKeywords(message);
            
            if (companies.length > 0) {
                responseMessage = `I found ${companies.length} companies that match your interests:`;
            } else {
                // Try recommendation system
                companies = getRecommendations(studentProfile);
                if (companies.length > 0) {
                    responseMessage = "Based on your profile, here are some companies that might be a great fit for you:";
                }
            }
        }
        
        // Apply current filters
        companies = this.applyFiltersToCompanies(companies);
        
        // Limit results for better UX
        companies = companies.slice(0, 5);
        
        if (companies.length === 0) {
            responseMessage = "I couldn't find companies matching your specific criteria. Try being more general or check out these popular options:";
            companies = companiesDatabase.slice(0, 3);
        }
        
        this.addMessage(responseMessage, 'bot', companies);
        
        // Add follow-up suggestion
        setTimeout(() => {
            this.addMessage("💡 Tip: You can use the filters on the right to narrow down results, or ask me about specific companies, locations, or job types!", 'bot');
        }, 2000);
    }
    
    extractStudentProfile(message) {
        const profile = {
            fieldOfStudy: '',
            experienceLevel: '',
            locationPreference: ''
        };
        
        // Extract field of study
        if (message.includes('computer science') || message.includes('cs') || message.includes('software')) {
            profile.fieldOfStudy = 'computer science';
        } else if (message.includes('business') || message.includes('finance') || message.includes('marketing')) {
            profile.fieldOfStudy = 'business';
        } else if (message.includes('engineering') || message.includes('mechanical') || message.includes('electrical')) {
            profile.fieldOfStudy = 'engineering';
        } else if (message.includes('data science') || message.includes('analytics')) {
            profile.fieldOfStudy = 'data science';
        }
        
        // Extract experience level
        if (message.includes('intern') || message.includes('internship')) {
            profile.experienceLevel = 'internship';
        } else if (message.includes('entry') || message.includes('new grad') || message.includes('fresh')) {
            profile.experienceLevel = 'entry-level';
        }
        
        // Extract location preference
        if (message.includes('remote')) {
            profile.locationPreference = 'remote';
        } else if (message.includes('new york') || message.includes('nyc')) {
            profile.locationPreference = 'new-york';
        } else if (message.includes('san francisco') || message.includes('sf')) {
            profile.locationPreference = 'san-francisco';
        }
        
        return profile;
    }
    
    applyFilters() {
        // This method can be called when filters change to update current results
        const lastMessage = this.conversationHistory[this.conversationHistory.length - 1];
        if (lastMessage && lastMessage.sender === 'bot' && lastMessage.companies) {
            const filteredCompanies = this.applyFiltersToCompanies(lastMessage.companies);
            // Update the display with filtered results
            this.updateCompaniesDisplay(filteredCompanies);
        }
    }
    
    applyFiltersToCompanies(companies) {
        return companies.filter(company => {
            if (this.currentFilters.industry && company.industry !== this.currentFilters.industry) {
                return false;
            }
            if (this.currentFilters.location && company.location !== this.currentFilters.location) {
                return false;
            }
            if (this.currentFilters.experienceLevel && 
                !company.experienceLevels.includes(this.currentFilters.experienceLevel)) {
                return false;
            }
            return true;
        });
    }
    
    updateStats() {
        const activeFilterCount = Object.values(this.currentFilters).filter(f => f !== '').length;
        this.activeFilters.textContent = activeFilterCount;
        
        // Update companies count based on current filters
        const filtered = filterCompanies(this.currentFilters);
        this.companiesCount.textContent = filtered.length;
    }
    
    // Query detection methods
    isGreeting(message) {
        const greetings = ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'];
        return greetings.some(greeting => message.includes(greeting));
    }
    
    isThankYou(message) {
        const thanks = ['thank', 'thanks', 'appreciate', 'grateful'];
        return thanks.some(thank => message.includes(thank));
    }
    
    isHelpRequest(message) {
        const helpTerms = ['help', 'assist', 'what can you do', 'how do i', 'guide me'];
        return helpTerms.some(term => message.includes(term));
    }
    
    isRemoteWorkQuery(message) {
        const remoteTerms = ['remote', 'work from home', 'wfh', 'distributed', 'virtual'];
        return remoteTerms.some(term => message.includes(term));
    }
    
    isInternshipQuery(message) {
        const internTerms = ['intern', 'internship', 'co-op', 'summer job'];
        return internTerms.some(term => message.includes(term));
    }
    
    isEntryLevelQuery(message) {
        const entryTerms = ['entry level', 'new grad', 'fresh graduate', 'junior', 'beginner'];
        return entryTerms.some(term => message.includes(term));
    }
    
    isTechCompaniesQuery(message) {
        const techTerms = ['tech', 'technology', 'software', 'startup', 'silicon valley'];
        return techTerms.some(term => message.includes(term));
    }
    
    isFinanceQuery(message) {
        const financeTerms = ['finance', 'banking', 'investment', 'financial', 'wall street'];
        return financeTerms.some(term => message.includes(term));
    }
    
    isHealthcareQuery(message) {
        const healthcareTerms = ['healthcare', 'pharmaceutical', 'medical', 'biotech', 'health'];
        return healthcareTerms.some(term => message.includes(term));
    }
    
    isConsultingQuery(message) {
        const consultingTerms = ['consulting', 'consultant', 'advisory', 'strategy', 'mckinsey'];
        return consultingTerms.some(term => message.includes(term));
    }
}

// Initialize the chatbot when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new CareerChatbot();
});