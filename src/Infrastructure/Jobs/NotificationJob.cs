using Infrastructure.Services;
using Quartz;

namespace Infrastructure.Jobs;

public class NotificationJob(NotificationSenderService notificationSenderService) : IJob
{
  public const string Id = nameof(NotificationJob);
  public const string TriggerId = $"{Id}-trigger";
  
  public async ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
  {
      await notificationSenderService.SendPendingNotifications(cancellationToken);
  }
}
