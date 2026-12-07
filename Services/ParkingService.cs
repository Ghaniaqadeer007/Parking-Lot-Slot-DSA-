namespace ParkingLotSlotAllocator.Services;

using ParkingLotSlotAllocator.Models;

public class ParkingService
{
    private static ParkingService? _instance;
    public static ParkingService Instance => _instance ??= new ParkingService();

    public const int TotalCapacity = 100;

    public event Action? OnStateChanged;

    public void InitializeGarage()
    {
        OnStateChanged?.Invoke();
    }

    public List<SlotInfo> GetAllSlots()
    {
        var list = new List<SlotInfo>(TotalCapacity);
        for (int i = 1; i <= TotalCapacity; i++)
        {
            list.Add(SlotInfo.Create(i, SlotState.Free));
        }
        return list;
    }

    public int FreeCount => TotalCapacity;
    public int TakenCount => 0;
    public int HeldCount => 0;
    public int ClosestFreeSlot => -1;
}
