trap "kill 0" EXIT

echo "Starting backend..."
(cd backend && npm run start 2>&1 | sed 's/^/[BACKEND] /') &

echo "Starting frontend..."
ng serve --host 0.0.0.0 2>&1 | sed 's/^/[FRONTEND] /' &

wait
