import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { 
  Calendar, MessageSquare, Star, Edit, ShieldAlert, CheckCircle, 
  Trash2, Eye, EyeOff, Save, RefreshCw, Layers, Sparkles
} from 'lucide-react';
import { api } from '../utils/api';

const AdminDashboard = () => {
  const { logout } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('appointments');
  
  // Data States
  const [appointments, setAppointments] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [content, setContent] = useState({});
  
  // Status States
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [alertMsg, setAlertMsg] = useState({ type: '', text: '' });

  // Form States for Content Editing (CMS)
  const [heroForm, setHeroForm] = useState({ title: '', subtitle: '', ctaText: '', emergencyPhone: '', emergencyText: '' });
  const [aboutForm, setAboutForm] = useState({ sectionTitle: '', title: '', description: '' });
  const [contactForm, setContactForm] = useState({ address: '', phone: '', email: '', gmapsEmbedUrl: '' });

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const appsData = await api.get('/appointments');
      const inqsData = await api.get('/inquiries');
      const testsData = await api.get('/testimonials');
      const contentData = await api.get('/content');

      setAppointments(appsData);
      setInquiries(inqsData);
      setTestimonials(testsData);
      setContent(contentData);

      // Populate CMS forms
      if (contentData.hero) setHeroForm(contentData.hero);
      if (contentData.about) setAboutForm(contentData.about);
      if (contentData.contact) setContactForm(contentData.contact);

    } catch (err) {
      triggerAlert('danger', 'Failed to retrieve admin panel data. Make sure backend is running.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchDashboardData();
  };

  const triggerAlert = (type, text) => {
    setAlertMsg({ type, text });
    setTimeout(() => setAlertMsg({ type: '', text: '' }), 4000);
  };

  // Appointment Handlers
  const handleUpdateAppStatus = async (id, status, notes) => {
    try {
      const result = await api.put(`/appointments/${id}`, { status, notes });
      setAppointments(prev => prev.map(app => (app._id === id || app.id === id) ? result.data : app));
      triggerAlert('success', `Appointment status updated to: ${status}`);
    } catch (err) {
      triggerAlert('danger', err.message || 'Error updating appointment');
    }
  };

  const handleDeleteApp = async (id) => {
    if (!window.confirm('Are you sure you want to delete this appointment record?')) return;
    try {
      await api.delete(`/appointments/${id}`);
      setAppointments(prev => prev.filter(app => app._id !== id && app.id !== id));
      triggerAlert('success', 'Appointment record deleted successfully');
    } catch (err) {
      triggerAlert('danger', err.message || 'Error deleting appointment');
    }
  };

  // Inquiry Handlers
  const handleToggleInquiryRead = async (id, isRead) => {
    try {
      const result = await api.put(`/inquiries/${id}`, { isRead });
      setInquiries(prev => prev.map(inq => (inq._id === id || inq.id === id) ? result.data : inq));
    } catch (err) {
      triggerAlert('danger', 'Error updating inquiry read state');
    }
  };

  const handleDeleteInquiry = async (id) => {
    if (!window.confirm('Delete this inquiry message?')) return;
    try {
      await api.delete(`/inquiries/${id}`);
      setInquiries(prev => prev.filter(inq => inq._id !== id && inq.id !== id));
      triggerAlert('success', 'Inquiry deleted successfully');
    } catch (err) {
      triggerAlert('danger', 'Error deleting inquiry');
    }
  };

  // Testimonial Handlers
  const handleModerateTestimonial = async (id, status) => {
    try {
      const result = await api.put(`/testimonials/${id}`, { status });
      setTestimonials(prev => prev.map(t => (t._id === id || t.id === id) ? result.data : t));
      triggerAlert('success', `Review status set to ${status}`);
    } catch (err) {
      triggerAlert('danger', 'Error moderating testimonial');
    }
  };

  const handleDeleteTestimonial = async (id) => {
    if (!window.confirm('Delete this testimonial?')) return;
    try {
      await api.delete(`/testimonials/${id}`);
      setTestimonials(prev => prev.filter(t => t._id !== id && t.id !== id));
      triggerAlert('success', 'Testimonial deleted successfully');
    } catch (err) {
      triggerAlert('danger', 'Error deleting testimonial');
    }
  };

  // Content (CMS) Handlers
  const handleSaveContent = async (key, formData) => {
    try {
      await api.put(`/content/${key}`, { value: formData });
      triggerAlert('success', `Website Copy Content block "${key}" saved successfully!`);
    } catch (err) {
      triggerAlert('danger', `Failed to save content block: ${err.message}`);
    }
  };

  // Calculated Stats
  const stats = {
    totalAppointments: appointments.length,
    pendingAppointments: appointments.filter(a => a.status === 'Pending').length,
    unreadInquiries: inquiries.filter(i => !i.isRead).length,
    pendingTestimonials: testimonials.filter(t => t.status === 'Pending').length,
  };

  return (
    <div className="admin-container section-padding">
      <div className="container admin-grid">
        
        {/* Sidebar Nav */}
        <aside className="admin-sidebar card glass">
          <div className="sidebar-header">
            <h3>JJ Staff Panel</h3>
            <p>Manage clinic appointments & content copy</p>
          </div>
          
          <nav className="sidebar-nav">
            <button className={`nav-tab-btn ${activeTab === 'appointments' ? 'active' : ''}`} onClick={() => setActiveTab('appointments')}>
              <Calendar size={18} />
              <span>Appointments</span>
              {stats.pendingAppointments > 0 && <span className="count-badge pending">{stats.pendingAppointments}</span>}
            </button>
            
            <button className={`nav-tab-btn ${activeTab === 'inquiries' ? 'active' : ''}`} onClick={() => setActiveTab('inquiries')}>
              <MessageSquare size={18} />
              <span>Inquiries</span>
              {stats.unreadInquiries > 0 && <span className="count-badge unread">{stats.unreadInquiries}</span>}
            </button>
            
            <button className={`nav-tab-btn ${activeTab === 'testimonials' ? 'active' : ''}`} onClick={() => setActiveTab('testimonials')}>
              <Star size={18} />
              <span>Reviews Moderation</span>
              {stats.pendingTestimonials > 0 && <span className="count-badge tests">{stats.pendingTestimonials}</span>}
            </button>
            
            <button className={`nav-tab-btn ${activeTab === 'cms' ? 'active' : ''}`} onClick={() => setActiveTab('cms')}>
              <Layers size={18} />
              <span>CMS Copy Editor</span>
            </button>
          </nav>
          
          <div className="sidebar-footer">
            <button className="btn btn-outline" onClick={handleRefresh} disabled={refreshing} style={{ width: '100%', marginBottom: '0.75rem' }}>
              <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
              <span>Refresh Panel</span>
            </button>
            <button className="btn btn-primary" onClick={logout} style={{ width: '100%' }}>
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Dashboard Main Area */}
        <main className="admin-main">
          
          {/* Alerts */}
          {alertMsg.text && (
            <div className={`admin-alert alert-${alertMsg.type} animate-fade-in`}>
              <ShieldAlert size={18} />
              <span>{alertMsg.text}</span>
            </div>
          )}

          {/* Quick Stats Widgets */}
          <section className="stats-widgets">
            <div className="widget-card card">
              <span className="title">Bookings</span>
              <span className="value">{stats.totalAppointments}</span>
              <span className="desc">{stats.pendingAppointments} awaiting review</span>
            </div>
            <div className="widget-card card">
              <span className="title">New Messages</span>
              <span className="value">{stats.unreadInquiries}</span>
              <span className="desc">Patient inquiries unread</span>
            </div>
            <div className="widget-card card">
              <span className="title">Pending Reviews</span>
              <span className="value">{stats.pendingTestimonials}</span>
              <span className="desc">Awaiting display approval</span>
            </div>
          </section>

          {loading ? (
            <div className="admin-loading-state">
              <RefreshCw size={36} className="animate-spin text-gradient" />
              <p>Loading dashboard records...</p>
            </div>
          ) : (
            <div className="tab-viewport">
              
              {/* Tab 1: Appointments list */}
              {activeTab === 'appointments' && (
                <div className="dashboard-card card animate-fade-in">
                  <div className="card-header">
                    <h2>Patient Appointments</h2>
                  </div>
                  
                  {appointments.length === 0 ? (
                    <p className="no-records">No appointments found.</p>
                  ) : (
                    <div className="table-responsive">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Patient</th>
                            <th>Contact</th>
                            <th>Treatment</th>
                            <th>Date / Time</th>
                            <th>Notes</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {appointments.map((app) => (
                            <tr key={app._id || app.id}>
                              <td><strong>{app.name}</strong></td>
                              <td>
                                <div className="cell-flex">
                                  <span>{app.phone}</span>
                                  <span className="email-sub">{app.email}</span>
                                </div>
                              </td>
                              <td><span className="treatment-badge">{app.treatment}</span></td>
                              <td>
                                <div className="cell-flex">
                                  <span>{app.date}</span>
                                  <span className="time-sub">{app.time}</span>
                                </div>
                              </td>
                              <td className="notes-cell">
                                <input 
                                  type="text" 
                                  defaultValue={app.notes}
                                  placeholder="Add admin note..."
                                  onBlur={(e) => handleUpdateAppStatus(app._id || app.id, app.status, e.target.value)}
                                  className="table-inline-input"
                                />
                              </td>
                              <td>
                                <span className={`status-pill pill-${app.status.toLowerCase()}`}>
                                  {app.status}
                                </span>
                              </td>
                              <td>
                                <div className="action-buttons-cell">
                                  {app.status === 'Pending' && (
                                    <button 
                                      className="act-btn btn-success-sm" 
                                      onClick={() => handleUpdateAppStatus(app._id || app.id, 'Confirmed', app.notes)}
                                      title="Confirm Booking"
                                    >
                                      <CheckCircle size={14} />
                                    </button>
                                  )}
                                  {app.status === 'Confirmed' && (
                                    <button 
                                      className="act-btn btn-primary-sm" 
                                      onClick={() => handleUpdateAppStatus(app._id || app.id, 'Completed', app.notes)}
                                      title="Mark Completed"
                                    >
                                      <CheckCircle size={14} />
                                    </button>
                                  )}
                                  {app.status !== 'Cancelled' && app.status !== 'Completed' && (
                                    <button 
                                      className="act-btn btn-danger-sm" 
                                      onClick={() => handleUpdateAppStatus(app._id || app.id, 'Cancelled', app.notes)}
                                      title="Cancel Appointment"
                                    >
                                      <EyeOff size={14} />
                                    </button>
                                  )}
                                  <button 
                                    className="act-btn btn-delete-sm" 
                                    onClick={() => handleDeleteApp(app._id || app.id)}
                                    title="Delete Record"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Inquiries list */}
              {activeTab === 'inquiries' && (
                <div className="dashboard-card card animate-fade-in">
                  <div className="card-header">
                    <h2>Patient Messages & Inquiries</h2>
                  </div>
                  
                  {inquiries.length === 0 ? (
                    <p className="no-records">No inquiries found.</p>
                  ) : (
                    <div className="inquiries-list-container">
                      {inquiries.map((inq) => (
                        <div className={`inquiry-record-card card ${!inq.isRead ? 'unread' : ''}`} key={inq._id || inq.id}>
                          <div className="inq-card-header">
                            <div>
                              <h4>{inq.subject}</h4>
                              <span className="inq-author">From: <strong>{inq.name}</strong> ({inq.email}) {inq.phone && `| Tel: ${inq.phone}`}</span>
                            </div>
                            <span className="inq-date">{new Date(inq.createdAt).toLocaleDateString()}</span>
                          </div>
                          
                          <p className="inq-message">"{inq.message}"</p>
                          
                          <div className="inq-actions">
                            <button className="btn btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }} onClick={() => handleToggleInquiryRead(inq._id || inq.id, !inq.isRead)}>
                              {inq.isRead ? (
                                <><EyeOff size={14} /> Mark Unread</>
                              ) : (
                                <><Eye size={14} /> Mark Read</>
                              )}
                            </button>
                            
                            <button className="btn btn-outline" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', borderColor: 'var(--danger)', color: 'var(--danger)' }} onClick={() => handleDeleteInquiry(inq._id || inq.id)}>
                              <Trash2 size={14} /> Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 3: Reviews/Testimonials list */}
              {activeTab === 'testimonials' && (
                <div className="dashboard-card card animate-fade-in">
                  <div className="card-header">
                    <h2>Review & Testimonial Moderation</h2>
                  </div>
                  
                  {testimonials.length === 0 ? (
                    <p className="no-records">No testimonials submitted.</p>
                  ) : (
                    <div className="table-responsive">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Patient</th>
                            <th>Rating</th>
                            <th>Treatment</th>
                            <th>Comment</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {testimonials.map((t) => (
                            <tr key={t._id || t.id}>
                              <td><strong>{t.name}</strong></td>
                              <td>
                                <div style={{ display: 'flex', gap: '2px', color: 'var(--rating)' }}>
                                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} fill="var(--rating)" />)}
                                </div>
                              </td>
                              <td>{t.treatment || 'General Treatment'}</td>
                              <td style={{ maxWidth: '300px', whiteSpace: 'normal', fontSize: '0.9rem' }}>"{t.comment}"</td>
                              <td>
                                <span className={`status-pill pill-${t.status.toLowerCase()}`}>
                                  {t.status}
                                </span>
                              </td>
                              <td>
                                <div className="action-buttons-cell">
                                  {t.status !== 'Approved' && (
                                    <button 
                                      className="act-btn btn-success-sm" 
                                      onClick={() => handleModerateTestimonial(t._id || t.id, 'Approved')}
                                      title="Approve & Publish"
                                    >
                                      <CheckCircle size={14} />
                                    </button>
                                  )}
                                  {t.status !== 'Rejected' && (
                                    <button 
                                      className="act-btn btn-danger-sm" 
                                      onClick={() => handleModerateTestimonial(t._id || t.id, 'Rejected')}
                                      title="Reject Testimonial"
                                    >
                                      <EyeOff size={14} />
                                    </button>
                                  )}
                                  <button 
                                    className="act-btn btn-delete-sm" 
                                    onClick={() => handleDeleteTestimonial(t._id || t.id)}
                                    title="Delete review"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 4: CMS Content Editor */}
              {activeTab === 'cms' && (
                <div className="dashboard-card card animate-fade-in">
                  <div className="card-header">
                    <h2>Website CMS Copy Editor</h2>
                    <p>Modify key copywriting variables on the homepage dynamically.</p>
                  </div>
                  
                  <div className="cms-sections">
                    {/* CMS Subsection: Hero */}
                    <div className="cms-block card">
                      <h3>Hero Section Configuration</h3>
                      <div className="form-group">
                        <label>Hero Welcome Title</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          value={heroForm.title} 
                          onChange={(e) => setHeroForm({ ...heroForm, title: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>Hero Subtitle description</label>
                        <textarea 
                          className="form-control" 
                          rows="2"
                          value={heroForm.subtitle} 
                          onChange={(e) => setHeroForm({ ...heroForm, subtitle: e.target.value })}
                        ></textarea>
                      </div>
                      <div className="cms-form-row">
                        <div className="form-group">
                          <label>CTA Button Text</label>
                          <input 
                            type="text" 
                            className="form-control" 
                            value={heroForm.ctaText} 
                            onChange={(e) => setHeroForm({ ...heroForm, ctaText: e.target.value })}
                          />
                        </div>
                        <div className="form-group">
                          <label>Emergency Support Phone</label>
                          <input 
                            type="text" 
                            className="form-control" 
                            value={heroForm.emergencyPhone} 
                            onChange={(e) => setHeroForm({ ...heroForm, emergencyPhone: e.target.value })}
                          />
                        </div>
                      </div>
                      <button className="btn btn-primary" onClick={() => handleSaveContent('hero', heroForm)}>
                        <Save size={16} /> Save Hero Section
                      </button>
                    </div>

                    {/* CMS Subsection: About */}
                    <div className="cms-block card">
                      <h3>About Clinic Configuration</h3>
                      <div className="form-group">
                        <label>Section Badge</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          value={aboutForm.sectionTitle} 
                          onChange={(e) => setAboutForm({ ...aboutForm, sectionTitle: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>About Main Heading</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          value={aboutForm.title} 
                          onChange={(e) => setAboutForm({ ...aboutForm, title: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>About Detail Paragraph</label>
                        <textarea 
                          className="form-control" 
                          rows="4"
                          value={aboutForm.description} 
                          onChange={(e) => setAboutForm({ ...aboutForm, description: e.target.value })}
                        ></textarea>
                      </div>
                      <button className="btn btn-primary" onClick={() => handleSaveContent('about', { ...content.about, ...aboutForm })}>
                        <Save size={16} /> Save About Section
                      </button>
                    </div>

                    {/* CMS Subsection: Contact */}
                    <div className="cms-block card">
                      <h3>Contact Info & Map Location</h3>
                      <div className="form-group">
                        <label>Physical Address</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          value={contactForm.address} 
                          onChange={(e) => setContactForm({ ...contactForm, address: e.target.value })}
                        />
                      </div>
                      <div className="cms-form-row">
                        <div className="form-group">
                          <label>Clinic Hotline</label>
                          <input 
                            type="text" 
                            className="form-control" 
                            value={contactForm.phone} 
                            onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                          />
                        </div>
                        <div className="form-group">
                          <label>Reception Email</label>
                          <input 
                            type="email" 
                            className="form-control" 
                            value={contactForm.email} 
                            onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label>Google Maps Embed URL Iframe</label>
                        <textarea 
                          className="form-control" 
                          rows="2"
                          value={contactForm.gmapsEmbedUrl} 
                          onChange={(e) => setContactForm({ ...contactForm, gmapsEmbedUrl: e.target.value })}
                        ></textarea>
                      </div>
                      <button className="btn btn-primary" onClick={() => handleSaveContent('contact', { ...content.contact, ...contactForm })}>
                        <Save size={16} /> Save Contact Info
                      </button>
                    </div>

                  </div>
                </div>
              )}

            </div>
          )}

        </main>
      </div>

      <style>{`
        .admin-grid {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 2.5rem;
          margin-top: 50px;
        }

        @media (max-width: 992px) {
          .admin-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Sidebar styling */
        .admin-sidebar {
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          height: fit-content;
        }

        .sidebar-header h3 {
          font-size: 1.25rem;
          color: var(--text-primary);
        }

        .sidebar-header p {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin: 0;
        }

        .sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .nav-tab-btn {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          width: 100%;
          padding: 0.8rem 1rem;
          border-radius: var(--radius-md);
          background: none;
          border: none;
          color: var(--text-secondary);
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: var(--transition);
          position: relative;
        }

        .nav-tab-btn:hover {
          background-color: var(--bg-tertiary);
          color: var(--text-primary);
        }

        .nav-tab-btn.active {
          background-color: var(--primary-light);
          color: var(--primary);
        }

        body.dark-mode .nav-tab-btn.active {
          background-color: rgba(45, 212, 191, 0.15);
          color: #2dd4bf;
        }

        .count-badge {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 0.7rem;
          color: white;
          padding: 0.15rem 0.4rem;
          border-radius: 10px;
          font-weight: 700;
        }

        .count-badge.pending { background-color: var(--warning); }
        .count-badge.unread { background-color: var(--danger); }
        .count-badge.tests { background-color: var(--secondary); }

        /* Stats cards block */
        .stats-widgets {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        @media (max-width: 576px) {
          .stats-widgets {
            grid-template-columns: 1fr;
          }
        }

        .widget-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
        }

        .widget-card .title {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .widget-card .value {
          font-size: 2.2rem;
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1.1;
          margin: 0.25rem 0;
        }

        .widget-card .desc {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        /* Table details styles */
        .dashboard-card {
          padding: 2.5rem;
        }

        @media (max-width: 576px) {
          .dashboard-card {
            padding: 1.5rem;
          }
        }

        .card-header {
          margin-bottom: 2rem;
          border-bottom: 1.5px solid var(--border-color);
          padding-bottom: 1rem;
        }

        .card-header h2 {
          font-size: 1.4rem;
          color: var(--text-primary);
        }

        .card-header p {
          font-size: 0.85rem;
          color: var(--text-muted);
          margin: 0;
        }

        .no-records {
          text-align: center;
          padding: 3rem 0;
          color: var(--text-muted);
        }

        .table-responsive {
          width: 100%;
          overflow-x: auto;
        }

        .admin-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 0.9rem;
        }

        .admin-table th, .admin-table td {
          padding: 1rem;
          border-bottom: 1px solid var(--border-color);
        }

        .admin-table th {
          font-weight: 700;
          color: var(--text-secondary);
          background-color: var(--bg-secondary);
        }

        .cell-flex {
          display: flex;
          flex-direction: column;
        }

        .email-sub, .time-sub {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .treatment-badge {
          display: inline-block;
          font-size: 0.75rem;
          background-color: var(--secondary-light);
          color: var(--secondary);
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
          font-weight: 600;
        }

        body.dark-mode .treatment-badge {
          background-color: rgba(2, 132, 199, 0.15);
          color: #38bdf8;
        }

        .table-inline-input {
          width: 100%;
          border: none;
          background: transparent;
          font-size: 0.85rem;
          color: var(--text-primary);
          padding: 0.25rem;
          border-bottom: 1px dashed var(--text-muted);
        }

        .table-inline-input:focus {
          outline: none;
          border-bottom: 1.5px solid var(--primary);
        }

        /* Status pill styling */
        .status-pill {
          display: inline-block;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.2rem 0.5rem;
          border-radius: 12px;
          text-transform: uppercase;
        }

        .pill-pending { background-color: #fef3c7; color: #d97706; }
        .pill-confirmed { background-color: #d1fae5; color: #059669; }
        .pill-completed { background-color: #e0f2fe; color: #0284c7; }
        .pill-cancelled { background-color: #fee2e2; color: #dc2626; }
        .pill-approved { background-color: #d1fae5; color: #059669; }
        .pill-rejected { background-color: #fee2e2; color: #dc2626; }

        .action-buttons-cell {
          display: flex;
          gap: 0.35rem;
        }

        .act-btn {
          border: none;
          cursor: pointer;
          width: 28px;
          height: 28px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
        }

        .btn-success-sm { background-color: #d1fae5; color: #059669; }
        .btn-success-sm:hover { background-color: #059669; color: white; }
        .btn-primary-sm { background-color: #e0f2fe; color: #0284c7; }
        .btn-primary-sm:hover { background-color: #0284c7; color: white; }
        .btn-danger-sm { background-color: #fee2e2; color: #dc2626; }
        .btn-danger-sm:hover { background-color: #dc2626; color: white; }
        .btn-delete-sm { background-color: var(--bg-tertiary); color: var(--text-secondary); }
        .btn-delete-sm:hover { background-color: var(--text-primary); color: var(--bg-primary); }

        /* Inquiry management lists */
        .inquiries-list-container {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .inquiry-record-card {
          padding: 1.75rem;
        }

        .inquiry-record-card.unread {
          border-left: 4px solid var(--danger);
          background-color: rgba(239, 68, 68, 0.02);
        }

        .inq-card-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 1rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.5rem;
        }

        @media (max-width: 576px) {
          .inq-card-header {
            flex-direction: column;
            gap: 0.5rem;
          }
        }

        .inq-card-header h4 {
          font-size: 1.1rem;
          color: var(--text-primary);
        }

        .inq-author {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .inq-date {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .inq-message {
          font-size: 0.95rem;
          color: var(--text-primary);
          line-height: 1.6;
          margin-bottom: 1.25rem;
        }

        .inq-actions {
          display: flex;
          gap: 0.75rem;
        }

        /* CMS edit styles */
        .cms-sections {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }

        .cms-block {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .cms-block h3 {
          font-size: 1.15rem;
          border-bottom: 1.5px solid var(--border-color);
          padding-bottom: 0.5rem;
          color: var(--text-primary);
        }

        .cms-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        @media (max-width: 576px) {
          .cms-form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
        }

        /* Admin Alerts */
        .admin-alert {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem 1.25rem;
          border-radius: var(--radius-md);
          margin-bottom: 1.5rem;
          font-weight: 550;
          font-size: 0.95rem;
        }

        .alert-success { background-color: rgba(16, 185, 129, 0.1); color: var(--success); }
        .alert-danger { background-color: rgba(239, 68, 68, 0.1); color: var(--danger); }
        
        .admin-loading-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 5rem 0;
          gap: 1rem;
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
