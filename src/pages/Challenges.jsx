import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { challenges, CATEGORIES } from '../data/challenges';
import ChallengeCard from '../components/cards/ChallengeCard';
import { Search, Filter } from 'lucide-react';
import './Challenges.css';

const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function Challenges() {
  const { isCompleted, getAttemptsLeft } = useAuth();
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeDifficulty, setActiveDifficulty] = useState('All');
  const [search, setSearch] = useState('');

  const allCategories = ['All', ...CATEGORIES];

  const filtered = challenges.filter((c) => {
    const matchCat = activeCategory === 'All' || c.category === activeCategory;
    const matchDiff = activeDifficulty === 'All' || c.difficulty === activeDifficulty;
    const matchSearch = !search.trim() || c.title.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchDiff && matchSearch;
  });

  const completedCount = challenges.filter((c) => isCompleted(c.id)).length;

  return (
    <div className="page-wrapper challenges-page">
      <div className="container">
        {/* Header */}
        <div className="challenges-header animate-fade-up">
          <div>
            <h1 className="challenges-title">All Challenges</h1>
            <p className="challenges-subtitle">
              {completedCount}/{challenges.length} completed — practice HTML, CSS, and JavaScript
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="challenges-filters animate-fade-up" style={{ animationDelay: '0.1s' }}>
          {/* Search */}
          <div className="search-wrap">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Search challenges..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Category Tabs */}
          <div className="filter-group">
            {allCategories.map((cat) => (
              <button
                key={cat}
                className={`filter-tab ${activeCategory === cat ? 'filter-tab-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat === 'HTML' ? '🌐' : cat === 'CSS' ? '🎨' : cat === 'JS' ? '⚡' : ''}
                {' '}{cat}
              </button>
            ))}
          </div>

          {/* Difficulty Filter */}
          <div className="filter-group">
            <Filter size={14} className="filter-icon" />
            {DIFFICULTIES.map((d) => (
              <button
                key={d}
                className={`filter-tab ${activeDifficulty === d ? 'filter-tab-active' : ''}`}
                onClick={() => setActiveDifficulty(d)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <p className="results-count animate-fade-up">
          Showing <strong>{filtered.length}</strong> challenge{filtered.length !== 1 ? 's' : ''}
        </p>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="no-results">
            <p>No challenges found. Try adjusting your filters.</p>
          </div>
        ) : (
          <div className="challenges-grid animate-fade-up" style={{ animationDelay: '0.2s' }}>
            {filtered.map((c) => (
              <ChallengeCard
                key={c.id}
                challenge={c}
                attemptsLeft={getAttemptsLeft(c.id)}
                isCompleted={isCompleted(c.id)}
                isLocked={getAttemptsLeft(c.id) === 0 && !isCompleted(c.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
