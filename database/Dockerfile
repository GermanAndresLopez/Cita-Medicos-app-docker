FROM postgres:15-alpine

# Set default env variables (can be overridden by docker-compose)
ENV POSTGRES_USER=postgres
ENV POSTGRES_PASSWORD=postgres
ENV POSTGRES_DB=medical_appointments

# Copy initialization script
COPY init.sql /docker-entrypoint-initdb.d/
