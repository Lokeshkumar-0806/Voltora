import React from 'react';import {Link} from 'react-router-dom';
export function PageLayout({title,subtitle,children}){return <main className="wrap page"><div className="breadcrumbs"><Link to="/">Home</Link> / {title}</div><h1 className="page-title">{title}</h1>{subtitle&&<p className="page-subtitle">{subtitle}</p>}{children}</main>}
export function Empty({title,description,action='Explore products',to='/products'}){return <div className="empty"><h2>{title}</h2><p>{description}</p><Link className="primary" to={to}>{action}</Link></div>}
export function Confirmation({record,children}){return <div className="confirmation" role="status"><h2>Demo request successful</h2><p>Reference: <strong>{record.id}</strong></p><p>No request was sent to a server.</p>{children}</div>}
