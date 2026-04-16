# MiniEdu — Full Build Task

## Status
- [x] Landing page
- [x] Waitlist API
- [ ] Auth (Better Auth + Google OAuth)
- [ ] DB schema extended
- [ ] Payments (Autumn + Stripe)
- [ ] Dashboard child
- [ ] Dashboard parent
- [ ] Dashboard teacher
- [ ] Game player (quiz, matching, fill, true/false)
- [ ] Profile page
- [ ] Subscribe page
- [ ] Blog
- [ ] Admin panel
- [ ] Security (rate limiting, auth middleware, input validation)

## Decisions
- Roles: child, parent, teacher, admin (stored on user)
- Post-login redirect: by role
- Auth: email+password + Google OAuth
- Games: stored in DB, played via /games/:id
- Plans: free/mini/full/annual via Autumn
- Security: rate limiting on API, authenticated-only guards, input sanitization

## Port
7071
