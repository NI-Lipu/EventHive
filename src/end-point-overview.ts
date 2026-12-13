export const endPointOverview = {
    "EventHive": {
        "authentication": [
            {
                "method": "POST",
                "endpoint": "/api/v1/auth/signup",
                "access": "Public",
                "description": "Register a new user"
            },
            {
                "method": "POST",
                "endpoint": "/api/v1/auth/login",
                "access": "Public",
                "description": "Authenticate a user and generate an access token"
            }
        ],
        "events": [
            {
                "method": "POST",
                "endpoint": "/api/v1/events",
                "access": "Organizer",
                "description": "Create a new event"
            },
            {
                "method": "GET",
                "endpoint": "/api/v1/events",
                "access": "Public",
                "description": "Retrieve all events with search support"
            },
            {
                "method": "GET",
                "endpoint": "/api/v1/events/:id",
                "access": "Public",
                "description": "Retrieve event details by ID"
            },
            {
                "method": "PATCH",
                "endpoint": "/api/v1/events/:id",
                "access": "Event-owning organizer",
                "description": "Update an owned event"
            },
            {
                "method": "DELETE",
                "endpoint": "/api/v1/events/:id",
                "access": "Event-owning organizer",
                "description": "Delete an owned event"
            }
        ],
        "bookings": [
            {
                "method": "POST",
                "endpoint": "/api/v1/bookings",
                "access": "Authenticated user",
                "description": "Book tickets for an event"
            },
            {
                "method": "GET",
                "endpoint": "/api/v1/bookings",
                "access": "Authenticated user",
                "description": "Retrieve the authenticated user's bookings"
            },
            {
                "method": "PATCH",
                "endpoint": "/api/v1/bookings/:id/cancel",
                "access": "Booking owner",
                "description": "Cancel an existing booking"
            }
        ]
    }
}