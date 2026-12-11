from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from tasks.models import Task


class Command(BaseCommand):
    help = 'Create demo users and tasks'

    def handle(self, *args, **options):
        demo_user, created = User.objects.get_or_create(
            username='demo_user',
            defaults={'email': 'demo@example.com'}
        )
        if created:
            demo_user.set_password('ChangeThisDemoPassword123!')
            demo_user.save()

        if not Task.objects.filter(user=demo_user).exists():
            Task.objects.create(
                user=demo_user,
                title='Review project requirements',
                description='Read the TaskList project guide.',
                is_completed=False
            )
            Task.objects.create(
                user=demo_user,
                title='Test task creation',
                description='Create a task through the API.',
                is_completed=True
            )

        self.stdout.write(self.style.SUCCESS('Demo data is ready.'))
