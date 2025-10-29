from django.db import models
from django.utils import timezone


class Item(models.Model):
    PRIMARY = 'Primary'
    SECONDARY = 'Secondary'
    GROUP_CHOICES = [
        (PRIMARY, 'Primary'),
        (SECONDARY, 'Secondary'),
    ]

    # Create required fields
    name = models.CharField(max_length=200)
    group = models.CharField(max_length=50, choices=GROUP_CHOICES)
    created_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ('group', 'name')
        ordering = ['-created_at']

        # Add indexes for faster DB queries
        indexes = [
            models.Index(fields=['group', 'name']),
        ]

    def save(self, *args, **kwargs):
        if self.name:
            self.name = self.name.strip() # Strip whitespace when inputting item names
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.name} ({self.group})"
