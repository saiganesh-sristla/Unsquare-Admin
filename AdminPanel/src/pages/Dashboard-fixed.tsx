import { useState, useEffect } from 'react';
import { leadsAPI } from '../services/api';
import { Lead, LeadsStats } from '../types';
import { HiOutlineUsers, HiOutlineEnvelope, HiOutlinePhone, HiOutlineClipboardDocumentList } from 'react-icons/hi2';

const Dashboard = () => {
  const [stats, setStats] = useState<LeadsStats>({
    totalLeads: 0,
    todayLeads: 0,
    thisWeekLeads: 0,
    thisMonthLeads: 0,
  });
  const [recentLeads, setRecentLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const result = await leadsAPI.getLeads();
      
      if (result.success && result.data) {
        const leads = result.data;
        
        // Calculate stats
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
        const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

        const todayCount = leads.filter((lead: Lead) => 
          new Date(lead.createdAt) >= today
        ).length;

        const weekCount = leads.filter((lead: Lead) => 
          new Date(lead.createdAt) >= weekAgo
        ).length;

        const monthCount = leads.filter((lead: Lead) => 
          new Date(lead.createdAt) >= monthAgo
        ).length;

        setStats({
          totalLeads: leads.length,
          todayLeads: todayCount,
          thisWeekLeads: weekCount,
          thisMonthLeads: monthCount,
        });

        // Get recent 5 leads
        setRecentLeads(leads.slice(0, 5));
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const statsCards = [
    {
      name: 'Total Leads',
      value: stats.totalLeads,
      icon: HiOutlineUsers,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      name: 'Today',
      value: stats.todayLeads,
      icon: HiOutlineClipboardDocumentList,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600',
    },
    {
      name: 'This Week',
      value: stats.thisWeekLeads,
      icon: HiOutlineEnvelope,
      color: 'bg-yellow-500',
      bgColor: 'bg-yellow-50',
      textColor: 'text-yellow-600',
    },
    {
      name: 'This Month',
      value: stats.thisMonthLeads,
      icon: HiOutlinePhone,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600',
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome section */}
      <div className="bg-gradient-to-r from-primary-600 to-blue-600 rounded-lg shadow-sm">
        <div className="px-6 py-8 text-white">
          <h1 className="text-3xl font-bold mb-2">Welcome back, Admin!</h1>
          <p className="text-primary-100">
            Here's what's happening with your leads today.
          </p>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat) => (
          <div key={stat.name} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className={`p-3 rounded-md ${stat.bgColor}`}>
                    <stat.icon className={`h-6 w-6 ${stat.textColor}`} />
                  </div>
                </div>
                <div className="ml-4 flex-1">
                  <p className="text-sm font-medium text-gray-500 truncate">
                    {stat.name}
                  </p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {stat.value}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent leads */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Recent Leads</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {recentLeads.length > 0 ? (
            recentLeads.map((lead) => (
              <div key={lead._id} className="px-6 py-4 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-primary-600">
                        {lead.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{lead.name}</p>
                      <p className="text-sm text-gray-500">{lead.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">{formatDate(lead.createdAt)}</p>
                    <p className="text-xs text-gray-400">{lead.projectType}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="px-6 py-8 text-center">
              <p className="text-gray-500">No leads found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
