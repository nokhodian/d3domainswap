Domain Trading Competition Platform: UI Specification
This document outlines the necessary user interfaces for the domain trading platform, focusing on functionality and user-facing details as described in the scope document.

1. Homepage / Competition Discovery
This is the main landing page for all users. It serves as the central hub for finding and joining trading competitions.

Functionality:

Connect Wallet: A primary button in the navigation bar for users to connect their Doma Wallet or other compatible wallets. The button should clearly show the connection status.

Competition Listings: Display competitions in a filterable and searchable list. Competitions should be visually separated into categories like "Active," "Upcoming," and "Completed."

Create Competition CTA: A prominent "Create Your Own Competition" button that directs users to the configuration page.

UI Details:

Navigation Bar: Should contain links to "Competitions," "Analytics," and the "Connect Wallet" button.

Competition Cards: Each competition in the list will be a self-contained card showing essential information at a glance:

Competition Name

Status (Live, Upcoming)

Total Prize Pool or Current Yield

Number of Participants

Start and End Dates/Countdown Timer

Filtering & Sorting: Users should be able to filter competitions by status, entry fee, or prize pool and sort by start date or number of participants.

Links To:

Competition Details Page (when a card is clicked)

Competition Creation Page (from the "Create" button)

User Portfolio Page (after wallet connection)

2. Competition Details Page
This page provides an in-depth view of a single competition.

Functionality:

Detailed Information: Displays all rules, prize structure, entry fees, and duration.

Join Competition: A clear call-to-action button for users to join. The platform will check for portfolio eligibility before allowing a user to join and collect fees upon entry.

Real-time Leaderboard: A dynamic table showing all current participants, their portfolio size, current yield, and rank.

Transparency Log: Display a log of trades and returns related to the competition from the marketplace data.

Analytics View: Show charts for yield performance and investor engagement for that specific competition.

UI Details:

Header Section: A prominent area showing the competition's name, prize pool, and a countdown timer.

Tabbed Interface: Use tabs to switch between "Details," "Leaderboard," and "Activity/Trades."

Join Button States: The "Join Competition" button should be disabled if a user's wallet is not connected or if they don't meet eligibility requirements, with a helpful tooltip explaining why.

Links To:

User Portfolio Page (for users to check their domains)

External Marketplace (links to view specific assets)

3. Competition Creation & Configuration Page
A guided, multi-step process for users to set up and launch their own trading competitions.

Functionality:

Parameter Setup: Allows the creator to define all competition parameters, including name, rules, duration, and fees.

Template Selection: Offer pre-configured templates for different competition types (e.g., "High-Yield Focus," "Beginner Friendly").

Customization: Allow for setting custom rules like cash strategies and transparency levels.

Portfolio Sync: A step to connect a smart contract for syncing portfolios on supported chains.

Review & Deploy: A final summary screen for the user to review all settings before launching the competition.

UI Details:

Wizard-style Interface: A step-by-step process with a progress bar (e.g., Step 1: Details, Step 2: Rules, Step 3: Review).

Interactive Controls: Use sliders for setting percentages (like fees), date pickers for duration, and toggles for rules.

Informative Tooltips: Provide help text for complex settings to guide the user.

Links To:

Competition Dashboard/Management Page (after successful creation)

4. User Portfolio & Profile Page
A personalized space for users to manage their assets and track their participation.

Functionality:

Wallet Connection: The primary feature if the user's wallet is not yet connected.

Domain Display: Retrieves and displays the user's tokenized domains, showing which are eligible for competitions.

Competition History: A log of all past and active competitions the user has participated in, including their rank and yield history.

Alert Settings: A section to manage email notification preferences for events like yield updates or competition endings.

UI Details:

Dashboard Layout: An overview section showing the connected wallet address and a summary of active participations.

Asset List: A clean table or grid view of tokenized domains.

Tabbed Navigation: Tabs to switch between "My Domains," "Active Competitions," and "Past Competitions."

Links To:

Competition Details Page (for any competition in their history)

5. Competition Dashboard / Management Page
This is a private dashboard for the creator of a competition to manage their event.

Functionality:

Creator-Specific Tools: Allows the creator to adjust settings post-launch (if permitted by the initial setup).

Performance Overview: View real-time analytics for their competition.

Winner Finalization: A tool to review final yields and officially declare winners after the competition concludes.

Trader Discovery: A feature to help discover top-performing traders or strategies that may not be listed in their competition.

UI Details:

Data-centric View: Focus on charts, graphs, and key metrics (KPIs) for the competition's health.

Admin Controls: Clearly separated controls for management actions, like "Finalize Winners," which should have a confirmation modal to prevent errors.

Links To:

The public Competition Details Page for their competition.

6. Platform Analytics Dashboard
A public page showing aggregated data and statistics from across the entire platform.

Functionality:

Platform-Wide Stats: Display key metrics like total trade volumes, number of active competitions, and total participants.

Global Leaderboards: Show rankings of the best-performing traders/strategies across all competitions.

Data Export: Provide an option for users to export logs and insights.

UI Details:

Visual Dashboards: Heavy use of charts (bar, line, pie) to make data easily digestible.

Date Range Filters: Allow users to view statistics for specific time periods.

Links To:

Competition Details pages for any listed competitions.

Possibly public profiles of top traders.