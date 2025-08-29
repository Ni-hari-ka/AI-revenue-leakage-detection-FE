import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart3, 
  TrendingUp, 
  AlertTriangle, 
  DollarSign, 
  Users, 
  Filter,
  Search,
  Eye,
  Edit,
  MessageSquare,
  Clock,
  CheckCircle,
  XCircle,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Download
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const Dashboard = () => {
  const [selectedSeverity, setSelectedSeverity] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' or 'table'

  // Sample data for charts
  const revenueData = [
    { month: 'Jan', actual: 125000, expected: 130000, leakage: 5000 },
    { month: 'Feb', actual: 118000, expected: 125000, leakage: 7000 },
    { month: 'Mar', actual: 132000, expected: 135000, leakage: 3000 },
    { month: 'Apr', actual: 128000, expected: 140000, leakage: 12000 },
    { month: 'May', actual: 145000, expected: 145000, leakage: 0 },
    { month: 'Jun', actual: 138000, expected: 150000, leakage: 12000 },
  ];

  const anomalyTypes = [
    { name: 'Missing Charges', value: 35, color: '#ef4444' },
    { name: 'Incorrect Rates', value: 25, color: '#f59e0b' },
    { name: 'Usage Mismatches', value: 20, color: '#3b82f6' },
    { name: 'Duplicates', value: 15, color: '#8b5cf6' },
    { name: 'Billing Errors', value: 5, color: '#6b7280' },
  ];

  // Sample ticket data
  const tickets = [
    {
      id: 'TKT-001',
      title: 'Missing API usage charges for Customer A',
      description: 'Customer A used 15,000 API calls but was only charged for 10,000',
      severity: 'critical',
      status: 'open',
      revenueImpact: 1250.00,
      customer: 'Customer A',
      service: 'API Calls',
      detectedDate: '2024-01-15',
      assignedTo: 'John Smith',
      tags: ['API', 'Missing Charges', 'High Value']
    },
    {
      id: 'TKT-002',
      title: 'Incorrect pricing tier applied',
      description: 'Customer B should be on Enterprise tier but charged Standard rates',
      severity: 'high',
      status: 'in_progress',
      revenueImpact: 850.00,
      customer: 'Customer B',
      service: 'Cloud Storage',
      detectedDate: '2024-01-14',
      assignedTo: 'Sarah Johnson',
      tags: ['Pricing', 'Tier Mismatch']
    },
    {
      id: 'TKT-003',
      title: 'Duplicate billing for support services',
      description: 'Customer C charged twice for premium support in January',
      severity: 'medium',
      status: 'resolved',
      revenueImpact: 299.00,
      customer: 'Customer C',
      service: 'Premium Support',
      detectedDate: '2024-01-13',
      assignedTo: 'Mike Davis',
      tags: ['Duplicate', 'Support', 'Resolved']
    },
    {
      id: 'TKT-004',
      title: 'Unused service charges',
      description: 'Customer D charged for database service not used in 30 days',
      severity: 'low',
      status: 'open',
      revenueImpact: 89.99,
      customer: 'Customer D',
      service: 'Database',
      detectedDate: '2024-01-12',
      assignedTo: 'Lisa Chen',
      tags: ['Unused Service', 'Database']
    },
    {
      id: 'TKT-005',
      title: 'Billing cycle mismatch',
      description: 'Customer E billed on wrong cycle causing revenue recognition issues',
      severity: 'high',
      status: 'open',
      revenueImpact: 2100.00,
      customer: 'Customer E',
      service: 'Enterprise Suite',
      detectedDate: '2024-01-11',
      assignedTo: 'Tom Wilson',
      tags: ['Billing Cycle', 'Enterprise', 'High Value']
    }
  ];

  const summaryStats = [
    {
      title: 'Total Revenue Impact',
      value: '$5,588.99',
      change: '+12.5%',
      changeType: 'increase',
      icon: DollarSign,
      color: 'text-danger-600',
      bgColor: 'bg-danger-50'
    },
    {
      title: 'Open Issues',
      value: '4',
      change: '+1',
      changeType: 'increase',
      icon: AlertTriangle,
      color: 'text-warning-600',
      bgColor: 'bg-warning-50'
    },
    {
      title: 'Critical Issues',
      value: '1',
      change: '0',
      changeType: 'neutral',
      icon: AlertTriangle,
      color: 'text-danger-600',
      bgColor: 'bg-danger-50'
    },
    {
      title: 'Customers Affected',
      value: '5',
      change: '+2',
      changeType: 'increase',
      icon: Users,
      color: 'text-primary-600',
      bgColor: 'bg-primary-50'
    }
  ];

  const filteredTickets = tickets.filter(ticket => {
    const matchesSeverity = selectedSeverity === 'all' || ticket.severity === selectedSeverity;
    const matchesStatus = selectedStatus === 'all' || ticket.status === selectedStatus;
    const matchesSearch = ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ticket.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ticket.service.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesSeverity && matchesStatus && matchesSearch;
  });

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-danger-100 text-danger-800 border-danger-200';
      case 'high': return 'bg-warning-100 text-warning-800 border-warning-200';
      case 'medium': return 'bg-primary-100 text-primary-800 border-primary-200';
      case 'low': return 'bg-neutral-100 text-neutral-800 border-neutral-200';
      default: return 'bg-neutral-100 text-neutral-800 border-neutral-200';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'bg-danger-100 text-danger-800';
      case 'in_progress': return 'bg-warning-100 text-warning-800';
      case 'resolved': return 'bg-success-100 text-success-800';
      default: return 'bg-neutral-100 text-neutral-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'open': return <AlertTriangle className="w-4 h-4" />;
      case 'in_progress': return <Clock className="w-4 h-4" />;
      case 'resolved': return <CheckCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const renderKanbanBoard = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {['open', 'in_progress', 'resolved'].map((status) => (
        <div key={status} className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-neutral-900 capitalize">
              {status.replace('_', ' ')} ({filteredTickets.filter(t => t.status === status).length})
            </h3>
          </div>
          
          <div className="space-y-3">
            <AnimatePresence>
              {filteredTickets
                .filter(ticket => ticket.status === status)
                .map((ticket) => (
                  <motion.div
                    key={ticket.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="bg-white p-4 rounded-lg shadow-sm border border-neutral-200 hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(ticket.severity)}`}>
                        {ticket.severity}
                      </span>
                      <button className="text-neutral-400 hover:text-neutral-600">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <h4 className="font-medium text-neutral-900 mb-2 line-clamp-2">
                      {ticket.title}
                    </h4>
                    
                    <p className="text-sm text-neutral-600 mb-3 line-clamp-2">
                      {ticket.description}
                    </p>
                    
                    <div className="space-y-2 mb-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-500">Revenue Impact:</span>
                        <span className="font-medium text-danger-600">
                          ${ticket.revenueImpact.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-500">Customer:</span>
                        <span className="font-medium">{ticket.customer}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mb-3">
                      {ticket.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-neutral-100 text-neutral-600 text-xs rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-neutral-500">
                      <span>{ticket.detectedDate}</span>
                      <span>{ticket.assignedTo}</span>
                    </div>
                  </motion.div>
                ))}
            </AnimatePresence>
          </div>
        </div>
      ))}
    </div>
  );

  const renderTableView = () => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-neutral-200">
          <thead className="bg-neutral-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                Issue
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                Severity
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                Revenue Impact
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                Customer
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-neutral-200">
            {filteredTickets.map((ticket) => (
              <tr key={ticket.id} className="hover:bg-neutral-50">
                <td className="px-6 py-4">
                  <div>
                    <div className="text-sm font-medium text-neutral-900">{ticket.title}</div>
                    <div className="text-sm text-neutral-500">{ticket.description}</div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(ticket.severity)}`}>
                    {ticket.severity}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(ticket.status)}`}>
                    {getStatusIcon(ticket.status)}
                    <span className="ml-1 capitalize">{ticket.status.replace('_', ' ')}</span>
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-danger-600">
                  ${ticket.revenueImpact.toFixed(2)}
                </td>
                <td className="px-6 py-4 text-sm text-neutral-900">
                  {ticket.customer}
                </td>
                <td className="px-6 py-4 text-sm font-medium">
                  <div className="flex items-center space-x-2">
                    <button className="text-primary-600 hover:text-primary-900">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="text-neutral-600 hover:text-neutral-900">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="text-neutral-600 hover:text-neutral-900">
                      <MessageSquare className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Revenue Leakage Dashboard</h1>
          <p className="text-neutral-600">Monitor and manage detected revenue anomalies</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="btn-secondary">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </button>
        </div>
      </motion.div>

      {/* Summary Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {summaryStats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-neutral-600">{stat.title}</p>
                <p className="text-2xl font-bold text-neutral-900">{stat.value}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              {stat.changeType === 'increase' ? (
                <ArrowUp className="w-4 h-4 text-success-500 mr-1" />
              ) : stat.changeType === 'decrease' ? (
                <ArrowDown className="w-4 h-4 text-danger-500 mr-1" />
              ) : null}
              <span className={stat.changeType === 'increase' ? 'text-success-600' : stat.changeType === 'decrease' ? 'text-danger-600' : 'text-neutral-600'}>
                {stat.change}
              </span>
              <span className="text-neutral-500 ml-1">from last month</span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {/* Revenue Trend Chart */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-medium text-neutral-900 mb-4">Revenue Trend & Leakage</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
              <Bar dataKey="actual" fill="#0ea5e9" name="Actual Revenue" />
              <Bar dataKey="expected" fill="#8b5cf6" name="Expected Revenue" />
              <Bar dataKey="leakage" fill="#ef4444" name="Revenue Leakage" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Anomaly Types Chart */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-medium text-neutral-900 mb-4">Anomaly Types Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={anomalyTypes}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {anomalyTypes.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Issues Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        {/* Filters and Controls */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex items-center space-x-4">
              <h3 className="text-lg font-medium text-neutral-900">Revenue Leakage Issues</h3>
              <span className="text-sm text-neutral-500">
                {filteredTickets.length} of {tickets.length} issues
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* View Mode Toggle */}
              <div className="flex items-center bg-neutral-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('kanban')}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'kanban'
                      ? 'bg-white text-neutral-900 shadow-sm'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Kanban
                </button>
                <button
                  onClick={() => setViewMode('table')}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'table'
                      ? 'bg-white text-neutral-900 shadow-sm'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Table
                </button>
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search issues..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm w-64"
                />
              </div>

              {/* Filters */}
              <select
                value={selectedSeverity}
                onChange={(e) => setSelectedSeverity(e.target.value)}
                className="px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
              >
                <option value="all">All Severities</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
              >
                <option value="all">All Statuses</option>
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
          </div>
        </div>

        {/* Issues Display */}
        {viewMode === 'kanban' ? renderKanbanBoard() : renderTableView()}
      </motion.div>
    </div>
  );
};

export default Dashboard;
