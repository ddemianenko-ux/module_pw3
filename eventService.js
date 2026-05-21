class NotificationService {

    sendEmail(email) {
        console.log(email);
    }

    sendSMS(phone) {
        console.log(phone);
    }

}

class EventService {

    register(user, event, callback) {

        const notificationService = new NotificationService();

        if (event.seats > 0) {

            event.seats--;

            notificationService.sendEmail(user.email);

            notificationService.sendSMS(user.phone);

            event.users.push(user);

            callback(null, 'registered');

        } else {

            event.waitlist.push(user);

            callback(null, 'waitlist');

        }

    }

}