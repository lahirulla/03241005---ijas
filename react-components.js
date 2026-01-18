// React Components for PC Consultant Application
const { useState, useEffect } = React;

// Animated Counter Component
const AnimatedCounter = ({ target, duration = 2000 }) => {
    const [count, setCount] = useState(0);
    
    useEffect(() => {
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(current));
            }
        }, 16);
        
        return () => clearInterval(timer);
    }, [target, duration]);
    
    return <span>{count}</span>;
};

// Progress Bar Component
const ProgressBar = ({ percentage, label, color = '#6366f1' }) => {
    const [width, setWidth] = useState(0);
    
    useEffect(() => {
        setTimeout(() => setWidth(percentage), 100);
    }, [percentage]);
    
    return (
        <div className="progress-container">
            <div className="progress-label">
                <span>{label}</span>
                <span>{percentage}%</span>
            </div>
            <div className="progress-bar">
                <div 
                    className="progress-fill" 
                    style={{ 
                        width: `${width}%`,
                        backgroundColor: color,
                        transition: 'width 1s ease-out'
                    }}
                />
            </div>
        </div>
    );
};

// Recommendation Details Modal Component
const RecommendationModal = ({ pc, onClose }) => {
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };
        
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [onClose]);
    
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{pc.name}</h2>
                    <button className="modal-close" onClick={onClose}>
                        <i className="fas fa-times"></i>
                    </button>
                </div>
                <div className="modal-body">
                    <div className="modal-price">{pc.price}</div>
                    <div className="modal-specs">
                        {Object.entries(pc.specs).map(([key, value]) => (
                            <div key={key} className="spec-row">
                                <span className="spec-label">{key}:</span>
                                <span className="spec-value">{value}</span>
                            </div>
                        ))}
                    </div>
                    <div className="modal-features">
                        <h3>Key Features</h3>
                        <ul>
                            <li>High performance for {pc.badge} tasks</li>
                            <li>Future-proof components</li>
                            <li>1 year warranty included</li>
                            <li>Free technical support</li>
                        </ul>
                    </div>
                    <div className="modal-actions">
                        <button className="btn-primary">
                            <i className="fas fa-shopping-cart"></i>
                            Configure & Buy
                        </button>
                        <button className="btn-secondary" onClick={onClose}>
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Stats Dashboard Component
const StatsDashboard = () => {
    const [stats, setStats] = useState({
        consultations: 0,
        happyCustomers: 0,
        pcConfigurations: 0,
        yearsExperience: 0
    });
    
    useEffect(() => {
        // Simulate loading stats
        setTimeout(() => {
            setStats({
                consultations: 15420,
                happyCustomers: 12890,
                pcConfigurations: 45,
                yearsExperience: 5
            });
        }, 500);
    }, []);
    
    return (
        <div className="stats-dashboard">
            <div className="stat-card">
                <i className="fas fa-users"></i>
                <div className="stat-number">
                    <AnimatedCounter target={stats.consultations} />
                </div>
                <div className="stat-label">Consultations</div>
            </div>
            <div className="stat-card">
                <i className="fas fa-smile"></i>
                <div className="stat-number">
                    <AnimatedCounter target={stats.happyCustomers} />
                </div>
                <div className="stat-label">Happy Customers</div>
            </div>
            <div className="stat-card">
                <i className="fas fa-desktop"></i>
                <div className="stat-number">
                    <AnimatedCounter target={stats.pcConfigurations} />
                </div>
                <div className="stat-label">PC Configurations</div>
            </div>
            <div className="stat-card">
                <i className="fas fa-award"></i>
                <div className="stat-number">
                    <AnimatedCounter target={stats.yearsExperience} />
                </div>
                <div className="stat-label">Years Experience</div>
            </div>
        </div>
    );
};

// Comparison Tool Component
const ComparisonTool = ({ pcs }) => {
    const [selectedPCs, setSelectedPCs] = useState([]);
    
    const togglePCSelection = (pc) => {
        setSelectedPCs(prev => {
            const isSelected = prev.some(p => p.name === pc.name);
            if (isSelected) {
                return prev.filter(p => p.name !== pc.name);
            } else if (prev.length < 3) {
                return [...prev, pc];
            }
            return prev;
        });
    };
    
    if (selectedPCs.length === 0) {
        return null;
    }
    
    return (
        <div className="comparison-tool">
            <h3>Compare Selected PCs</h3>
            <div className="comparison-table">
                <div className="comparison-header">
                    <div>Feature</div>
                    {selectedPCs.map(pc => (
                        <div key={pc.name} className="pc-column">
                            <strong>{pc.name}</strong>
                            <button 
                                className="remove-pc"
                                onClick={() => togglePCSelection(pc)}
                            >
                                <i className="fas fa-times"></i>
                            </button>
                        </div>
                    ))}
                </div>
                
                {['CPU', 'GPU', 'RAM', 'Storage', 'Price'].map(feature => (
                    <div key={feature} className="comparison-row">
                        <div className="feature-name">{feature}</div>
                        {selectedPCs.map(pc => (
                            <div key={pc.name} className="feature-value">
                                {feature === 'Price' ? pc.price : pc.specs[feature] || 'N/A'}
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

// Filter Component
const FilterPanel = ({ onFilterChange }) => {
    const [filters, setFilters] = useState({
        priceRange: 'all',
        brand: 'all',
        features: []
    });
    
    const handleFilterChange = (key, value) => {
        const newFilters = { ...filters, [key]: value };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };
    
    return (
        <div className="filter-panel">
            <h3>Filter Recommendations</h3>
            
            <div className="filter-group">
                <label>Price Range</label>
                <select 
                    value={filters.priceRange}
                    onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                >
                    <option value="all">All Prices</option>
                    <option value="under-1000">Under $1000</option>
                    <option value="1000-2000">$1000 - $2000</option>
                    <option value="over-2000">Over $2000</option>
                </select>
            </div>
            
            <div className="filter-group">
                <label>Brand Preference</label>
                <select 
                    value={filters.brand}
                    onChange={(e) => handleFilterChange('brand', e.target.value)}
                >
                    <option value="all">All Brands</option>
                    <option value="intel">Intel</option>
                    <option value="amd">AMD</option>
                    <option value="nvidia">NVIDIA</option>
                </select>
            </div>
            
            <div className="filter-group">
                <label>Features</label>
                <div className="checkbox-group">
                    {['RGB Lighting', 'Water Cooling', 'WiFi 6', 'Bluetooth 5.0'].map(feature => (
                        <label key={feature} className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={filters.features.includes(feature)}
                                onChange={(e) => {
                                    const features = e.target.checked
                                        ? [...filters.features, feature]
                                        : filters.features.filter(f => f !== feature);
                                    handleFilterChange('features', features);
                                }}
                            />
                            <span>{feature}</span>
                        </label>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Initialize React components
const initReactComponents = () => {
    // Stats Dashboard
    const statsContainer = document.getElementById('stats-dashboard');
    if (statsContainer) {
        const root = ReactDOM.createRoot(statsContainer);
        root.render(<StatsDashboard />);
    }
    
    // Comparison Tool
    const comparisonContainer = document.getElementById('comparison-tool');
    if (comparisonContainer) {
        const root = ReactDOM.createRoot(comparisonContainer);
        root.render(<ComparisonTool pcs={[]} />);
    }
    
    // Filter Panel
    const filterContainer = document.getElementById('filter-panel');
    if (filterContainer) {
        const root = ReactDOM.createRoot(filterContainer);
        root.render(<FilterPanel onFilterChange={(filters) => console.log('Filters changed:', filters)} />);
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initReactComponents);

// Export components for use in other files
window.PCConsultantComponents = {
    AnimatedCounter,
    ProgressBar,
    RecommendationModal,
    StatsDashboard,
    ComparisonTool,
    FilterPanel
};
