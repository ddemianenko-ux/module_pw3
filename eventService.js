class NotificationService {

    async sendEmail(email, message) {
        console.log(email, message);
    }

    async sendSMS(phone, message) {
        console.log(phone, message);
    }

}

class EventService {

    constructor(notificationService) {
        this.notificationService = notificationService;
    }

    async register(user, event) {

        if (!user || !event) {
            throw new Error('Invalid input');
        }

        if (event.seats > 0) {

            event.seats--;

            await this.notificationService.sendEmail(
                user.email,
                'Registered'
            );

            await this.notificationService.sendSMS(
                user.phone,
                'Registered'
            );

            event.users.push(user);

            return {
                status: 'registered'
            };

        } else {

            event.waitlist.push(user);

            return {
                status: 'waitlist'
            };

        }

    }

    async cancel() {

        return {
            status: 'cancelled'
        };

    }

}