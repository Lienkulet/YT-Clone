'use client';

import React, { useState } from 'react';
import { Menu, Search, Video, Bell, User, Home, TrendingUp, SubscriptIcon, Library, History, Clock, ThumbsUp, ChevronRight, Play } from 'lucide-react';

interface VideoData {
  id: number;
  thumbnail: string;
  title: string;
  channel: string;
  views: string;
  timestamp: string;
  duration: string;
  verified: boolean;
}

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  sidebarOpen: boolean;
}

interface ChannelItemProps {
  name: string;
}

interface VideoCardProps {
  video: VideoData;
}

export default function YouTubeHome() {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories: string[] = [
    'All', 'Gaming', 'Music', 'Live', 'News', 'Sports', 'Learning', 'Fashion', 
    'Podcasts', 'Comedy', 'Tech', 'Cooking', 'Travel', 'Animation'
  ];

  const videos: VideoData[] = [
    {
      id: 1,
      thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=225&fit=crop',
      title: 'Building a Modern Web App with React - Complete Tutorial 2024',
      channel: 'CodeMaster Pro',
      views: '1.2M',
      timestamp: '2 days ago',
      duration: '24:15',
      verified: true
    },
    {
      id: 2,
      thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=225&fit=crop',
      title: 'Top 10 Guitar Solos That Changed Music Forever',
      channel: 'Music Theory',
      views: '856K',
      timestamp: '1 week ago',
      duration: '18:42',
      verified: true
    },
    {
      id: 3,
      thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=225&fit=crop',
      title: 'How I Built a $10M SaaS Company in 3 Years',
      channel: 'Startup Stories',
      views: '2.3M',
      timestamp: '3 days ago',
      duration: '32:08',
      verified: true
    },
    {
      id: 4,
      thumbnail: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=400&h=225&fit=crop',
      title: 'Morning Meditation for Anxiety Relief - 10 Minutes',
      channel: 'Mindful Living',
      views: '445K',
      timestamp: '5 days ago',
      duration: '10:33',
      verified: false
    },
    {
      id: 5,
      thumbnail: 'https://images.unsplash.com/photo-1551721434-8b94ddff0e6d?w=400&h=225&fit=crop',
      title: 'Street Food Tour Tokyo - Trying EVERYTHING!',
      channel: 'Foodie Adventures',
      views: '3.1M',
      timestamp: '1 day ago',
      duration: '28:45',
      verified: true
    },
    {
      id: 6,
      thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=225&fit=crop',
      title: 'The Future of AI: What Happens Next?',
      channel: 'Tech Explained',
      views: '987K',
      timestamp: '4 days ago',
      duration: '15:22',
      verified: true
    },
    {
      id: 7,
      thumbnail: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=225&fit=crop',
      title: 'Extreme Sports Compilation 2024 - Best Moments',
      channel: 'Adrenaline Rush',
      views: '1.5M',
      timestamp: '6 days ago',
      duration: '21:17',
      verified: false
    },
    {
      id: 8,
      thumbnail: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=225&fit=crop',
      title: 'How to Design Better User Interfaces - UI/UX Tips',
      channel: 'Design Daily',
      views: '623K',
      timestamp: '2 weeks ago',
      duration: '19:58',
      verified: true
    },
    {
      id: 9,
      thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=225&fit=crop',
      title: 'Space Documentary: Journey to Mars',
      channel: 'Cosmos Channel',
      views: '5.2M',
      timestamp: '1 month ago',
      duration: '42:30',
      verified: true
    },
    {
      id: 10,
      thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=225&fit=crop',
      title: 'Acoustic Sessions Vol. 3 - Indie Artists Live',
      channel: 'Indie Music Hub',
      views: '234K',
      timestamp: '3 days ago',
      duration: '35:12',
      verified: false
    },
    {
      id: 11,
      thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=225&fit=crop',
      title: 'Learn Python in 2024 - Complete Beginner Course',
      channel: 'Programming Academy',
      views: '1.8M',
      timestamp: '1 week ago',
      duration: '3:24:15',
      verified: true
    },
    {
      id: 12,
      thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=225&fit=crop',
      title: 'Cyberpunk City Ambience - Rain Sounds for Study',
      channel: 'Ambient Worlds',
      views: '412K',
      timestamp: '2 days ago',
      duration: '2:00:00',
      verified: false
    }
  ];

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white font-sans">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-14 bg-[#0f0f0f] border-b border-[#272727] flex items-center justify-between px-4 z-50">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-[#272727] rounded-full transition-colors"
            aria-label="Toggle sidebar"
          >
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-1">
            <Play size={28} className="text-red-600 fill-red-600" />
            <span className="text-xl font-bold tracking-tight">YouTube</span>
          </div>
        </div>

        <div className="flex-1 max-w-2xl mx-8">
          <div className="flex items-center">
            <div className="flex-1 flex items-center bg-[#121212] border border-[#303030] rounded-l-full overflow-hidden focus-within:border-blue-500">
              <input
                type="text"
                placeholder="Search"
                className="flex-1 bg-transparent px-4 py-2 outline-none text-sm"
              />
            </div>
            <button 
              className="px-6 py-2 bg-[#222222] border border-[#303030] border-l-0 rounded-r-full hover:bg-[#2a2a2a] transition-colors"
              aria-label="Search"
            >
              <Search size={18} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            className="p-2 hover:bg-[#272727] rounded-full transition-colors"
            aria-label="Create video"
          >
            <Video size={20} />
          </button>
          <button 
            className="p-2 hover:bg-[#272727] rounded-full transition-colors relative"
            aria-label="Notifications"
          >
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full"></span>
          </button>
          <button 
            className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center ml-2 hover:bg-purple-700 transition-colors"
            aria-label="Account"
          >
            <User size={18} />
          </button>
        </div>
      </header>

      <div className="flex pt-14">
        {/* Sidebar */}
        <aside className={`fixed left-0 top-14 h-[calc(100vh-3.5rem)] bg-[#0f0f0f] border-r border-[#272727] overflow-y-auto transition-all duration-300 z-40 ${
          sidebarOpen ? 'w-60' : 'w-20'
        }`}>
          <nav className="py-3">
            <NavItem icon={<Home size={20} />} label="Home" active sidebarOpen={sidebarOpen} />
            <NavItem icon={<TrendingUp size={20} />} label="Trending" sidebarOpen={sidebarOpen} />
            <NavItem icon={<SubscriptIcon size={20} />} label="Subscriptions" sidebarOpen={sidebarOpen} />
            
            <div className="border-t border-[#272727] my-3"></div>
            
            <NavItem icon={<Library size={20} />} label="Library" sidebarOpen={sidebarOpen} />
            <NavItem icon={<History size={20} />} label="History" sidebarOpen={sidebarOpen} />
            <NavItem icon={<Clock size={20} />} label="Watch Later" sidebarOpen={sidebarOpen} />
            <NavItem icon={<ThumbsUp size={20} />} label="Liked Videos" sidebarOpen={sidebarOpen} />
            
            {sidebarOpen && (
              <>
                <div className="border-t border-[#272727] my-3"></div>
                <div className="px-6 mb-2">
                  <h3 className="text-sm font-semibold mb-3">Subscriptions</h3>
                  <ChannelItem name="CodeMaster Pro" />
                  <ChannelItem name="Music Theory" />
                  <ChannelItem name="Tech Explained" />
                  <ChannelItem name="Design Daily" />
                  <button className="flex items-center gap-2 w-full px-3 py-2 hover:bg-[#272727] rounded-lg transition-colors text-sm">
                    <ChevronRight size={16} />
                    <span>Show 12 more</span>
                  </button>
                </div>
              </>
            )}
          </nav>
        </aside>

        {/* Main Content */}
        <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-60' : 'ml-20'}`}>
          {/* Categories */}
          <div className="sticky top-14 bg-[#0f0f0f] border-b border-[#272727] z-30">
            <div className="flex gap-3 px-6 py-3 overflow-x-auto hide-scrollbar">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                    activeCategory === category
                      ? 'bg-white text-black'
                      : 'bg-[#272727] hover:bg-[#3f3f3f]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Video Grid */}
          <div className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {videos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          </div>
        </main>
      </div>

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

function NavItem({ icon, label, active = false, sidebarOpen }: NavItemProps) {
  return (
    <button
      className={`w-full flex items-center gap-6 px-6 py-2.5 hover:bg-[#272727] transition-colors ${
        active ? 'bg-[#272727]' : ''
      } ${!sidebarOpen ? 'justify-center' : ''}`}
    >
      <span className={active ? 'text-white' : 'text-gray-400'}>{icon}</span>
      {sidebarOpen && <span className="text-sm font-medium">{label}</span>}
    </button>
  );
}

function ChannelItem({ name }: ChannelItemProps) {
  return (
    <button className="flex items-center gap-3 w-full px-3 py-2 hover:bg-[#272727] rounded-lg transition-colors">
      <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex-shrink-0"></div>
      <span className="text-sm truncate">{name}</span>
    </button>
  );
}

function VideoCard({ video }: VideoCardProps) {
  const [isHovered, setIsHovered] = useState<boolean>(false);

  return (
    <div
      className="cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative mb-3 rounded-xl overflow-hidden bg-[#272727]">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full aspect-video object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute bottom-2 right-2 bg-black/90 px-1.5 py-0.5 rounded text-xs font-semibold">
          {video.duration}
        </div>
        {isHovered && (
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
            <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center animate-pulse">
              <Play size={24} className="fill-white ml-1" />
            </div>
          </div>
        )}
      </div>
      <div className="flex gap-3">
        <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex-shrink-0"></div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm line-clamp-2 mb-1 group-hover:text-gray-200 transition-colors">
            {video.title}
          </h3>
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <p className="hover:text-gray-200 transition-colors">{video.channel}</p>
            {video.verified && (
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
            )}
          </div>
          <p className="text-xs text-gray-400">
            {video.views} views • {video.timestamp}
          </p>
        </div>
      </div>
    </div>
  );
}