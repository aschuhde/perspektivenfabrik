using Quartz;

namespace Infrastructure.Jobs;

public class StoreNotificationJob : IJob
{
  public ValueTask Execute(IJobExecutionContext context, CancellationToken cancellationToken = default)
  {
    throw new NotImplementedException();
  }
}
