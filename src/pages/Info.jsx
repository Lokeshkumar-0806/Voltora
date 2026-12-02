import React from 'react';import {PageLayout,Empty} from '../components/PageLayout.jsx';import {BrandGrid} from './Home.jsx';import {policyContent} from '../db.js';
export function Brands(){return <PageLayout title="Discover Our Brands"><BrandGrid/></PageLayout>}
export function Info({type}){const [title,content]=policyContent[type];return <PageLayout title={title}><div className="panel narrow"><p>{content}</p></div></PageLayout>}
export function NotFound(){return <PageLayout title="Page not found"><Empty title="We couldn't find this page" action="Back to home" to="/"/></PageLayout>}
