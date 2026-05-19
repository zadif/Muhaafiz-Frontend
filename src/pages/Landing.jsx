import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const normalizeRoles = (userLike) => {
	const rawRoles = userLike?.role ?? userLike?.roles ?? userLike?.authorities ?? '';
	const roleList = Array.isArray(rawRoles) ? rawRoles : [rawRoles];

	return roleList
		.map((role) => {
			if (typeof role === 'string') return role;
			if (role && typeof role === 'object' && role.authority) return role.authority;
			return '';
		})
		.filter(Boolean)
		.map((role) => role.replace(/^ROLE_/, '').toUpperCase());
};

const getDashboardPath = (user) => {
	if (!user) return '/login';
	const roles = normalizeRoles(user);
	if (roles.includes('ADMIN')) return '/admin-dashboard';
	if (roles.includes('EMPLOYEE')) return '/employee-dashboard';
	return '/dashboard';
};

export default function Landing() {
	const { user } = useAuth();
	const dashboardPath = getDashboardPath(user);

	return (
		<div className="app-shell">
			<header className="site-header">
				<div className="brand">Muhaafiz</div>
				<nav className="nav-links">
					<Link className="text-link" to="/login">Sign in</Link>
					<Link className="button secondary" to="/signup">Create account</Link>
				</nav>
			</header>

			<main className="page">
				<section className="hero">
					<div className="hero-content">
						<span className="tag">Disaster Relief Management</span>
						<h1>Coordinate response efforts with calm, clear oversight.</h1>
						<p className="lead">
							Muhaafiz keeps missions, people, and resources aligned across Admin,
							Employee, User, and NGO roles. Built for fast, human-first response.
						</p>
						<div className="cta-row">
							<Link className="button" to={dashboardPath}>Get started</Link>
							<Link className="button secondary" to="/login">Sign in</Link>
						</div>
						<div className="stat-row">
							<div className="card muted">
								<p className="stat-label">Coverage</p>
								<p className="stat-value">Nationwide</p>
								<p className="stat-desc">Multi-region coordination</p>
							</div>
							<div className="card muted">
								<p className="stat-label">Roles</p>
								<p className="stat-value">4</p>
								<p className="stat-desc">Admins, employees, users, NGOs</p>
							</div>
							<div className="card muted">
								<p className="stat-label">Focus</p>
								<p className="stat-value">Readiness</p>
								<p className="stat-desc">Mission-driven collaboration</p>
							</div>
						</div>
					</div>

					<div className="card hero-visual">
						<p className="eyebrow">Live overview</p>
						<h3>Relief Command Window</h3>
						<div className="visual-list">
							<div className="visual-item">
								<div>
									<div className="pill">Active</div>
									<p><strong>Mission tracking</strong></p>
									<p className="muted">Real-time assignment visibility</p>
								</div>
								<span className="tag">Operations</span>
							</div>
							<div className="visual-item">
								<div>
									<div className="pill">Ready</div>
									<p><strong>Responder status</strong></p>
									<p className="muted">Availability and specialization</p>
								</div>
								<span className="tag">People</span>
							</div>
							<div className="visual-item">
								<div>
									<div className="pill">Connected</div>
									<p><strong>Community signals</strong></p>
									<p className="muted">Requests and NGO coordination</p>
								</div>
								<span className="tag">Support</span>
							</div>
						</div>
					</div>
				</section>

				<section className="section">
					<div className="section-header">
						<h2>Built for focused response teams</h2>
						<p className="lead">
							A shared space to plan missions, keep responders informed, and match resources to needs.
						</p>
					</div>
					<div className="grid-3 stagger">
						<div className="card role-card">
							<p className="eyebrow">Admin</p>
							<h3>Operational leadership</h3>
							<p className="muted">Onboard teams, assign missions, and track readiness in one place.</p>
						</div>
						<div className="card role-card">
							<p className="eyebrow">Employee</p>
							<h3>Field response</h3>
							<p className="muted">See assignments, update availability, and focus on the mission.</p>
						</div>
						<div className="card role-card">
							<p className="eyebrow">User</p>
							<h3>Community support</h3>
							<p className="muted">Report needs, request relief, and stay informed about updates.</p>
						</div>
						<div className="card role-card">
							<p className="eyebrow">NGO</p>
							<h3>Partner coordination</h3>
							<p className="muted">Collaborate with relief teams and keep resources aligned.</p>
						</div>
					</div>
				</section>

				<section className="section">
					<div className="section-header">
						<h2>Designed for clarity, not clutter</h2>
						<p className="lead">
							Simple dashboards with only the data that matters, so teams can move faster together.
						</p>
					</div>
					<div className="grid-2">
						<div className="card">
							<h3>Mission-first workflows</h3>
							<p className="muted">Every view keeps mission details, people, and readiness front and center.</p>
						</div>
						<div className="card">
							<h3>Calm coordination</h3>
							<p className="muted">A tone that supports stressful moments without overwhelming the team.</p>
						</div>
					</div>
				</section>

				<section className="section">
					<div className="card muted">
						<h2>Ready to see your workspace?</h2>
						<p className="lead">Sign in to start coordinating missions and responders.</p>
						<div className="cta-row">
							<Link className="button" to={dashboardPath}>Go to dashboard</Link>
							<Link className="button secondary" to="/signup">Request access</Link>
						</div>
					</div>
				</section>
			</main>
		</div>
	);
}